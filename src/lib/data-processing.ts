export interface MuseumObject {
  id: string;
  bullet: string;
  siteName?: string;
  title: string;
  descriptionHTML: string;
  categoryName: string;
  cultureName: string;
  subCultureName: string;
  dateCreated: number;
  mainImageURL: string;
  thumbnailURL: string;
  images: { mainURL: string; thumbnailURL: string; lastThumb?: boolean; lastThumbText?: string }[];
  audioClips: { mainURL: string; thumbnailURL: string }[];
  youtubeVideo: string;
  lat: number;
  lng: number;
  zoomLevel: number;
  
  // Computed properties
  categoryObjects?: MuseumObject[];
  mapParams?: { center: { lat: number; lng: number }; zoom: number };
  youTubeIds?: { mainURL: string }[];
  relatedNodes?: string[]; // array of bullets
}

export interface MuseumData {
  objects: MuseumObject[];
  objectIndex: Record<string, MuseumObject>;
  objectsByCategory: Record<string, MuseumObject[]>;
}

export async function fetchMuseumData(): Promise<MuseumData> {
  const response = await fetch('/api/overview/');
  if (!response.ok) {
    throw new Error(`Failed to fetch museum data: ${response.statusText}`);
  }
  
  let objectArr = await response.json();
  
  // Fallback for legacy JSON string padding (e.g., )]}',\\n)
  if (typeof objectArr === 'string') {
    objectArr = JSON.parse(objectArr.slice(5));
  }
  
  const objects: MuseumObject[] = [];
  const objectsByCategory: Record<string, MuseumObject[]> = {};
  const objectIndex: Record<string, MuseumObject> = {};
  
  const isYouTubeID = (s: string) => /^[A-Za-z0-9_-]{11}$/.test(s);
  
  objectArr.forEach((obj: MuseumObject) => {
    obj.id = obj.id || obj.bullet;
    obj.categoryName = String(obj.categoryName).toLowerCase();
    
    // Legacy re-mappings
    if (obj.categoryName === 'jewellery') {
      obj.categoryName = 'trade and conflict';
    } else if (obj.categoryName === 'weapon') {
      obj.categoryName = 'art and design';
    } else if (obj.categoryName === 'tool') {
      obj.categoryName = 'living and dying';
    } else if (obj.categoryName === 'art') {
      obj.categoryName = 'power and identity';
    }
    
    let cat = objectsByCategory[obj.categoryName];
    if (!cat) {
      cat = objectsByCategory[obj.categoryName] = [];
    }
    cat.push(obj);
    
    if (obj.categoryName === 'null') {
      obj.categoryObjects = [];
    } else {
      obj.categoryObjects = cat;
    }
    
    // Sanitize bullet
    obj.bullet = obj.bullet.replace(/[^a-z0-9]/gi, '-');
    
    if (!objectIndex[obj.bullet]) {
      objectIndex[obj.bullet] = obj;
      objects.push(obj);
      
      obj.mapParams = {
        center: { lat: obj.lat, lng: obj.lng },
        zoom: obj.zoomLevel
      };
    }
    
    obj.youTubeIds = [];
    if (obj.youtubeVideo && isYouTubeID(obj.youtubeVideo)) {
      obj.youTubeIds.push({ mainURL: obj.youtubeVideo });
    }
  });
  
  // Sort categories by dateCreated
  for (const catName in objectsByCategory) {
    objectsByCategory[catName].sort((a, b) => a.dateCreated - b.dateCreated);
  }
  
  return { objects, objectIndex, objectsByCategory };
}
