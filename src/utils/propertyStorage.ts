import { mockProperties, type Property } from "../data/mockProperties";

const STORAGE_KEY = "propertyx_all_properties";
const OLD_STORAGE_KEY = "propertyx_custom_properties";
const PATCHED_HARBOR_CONDO_IMAGE =
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800";

/**
 * Migrate from old storage format to new unified format
 */
function migrateFromOldStorage(): void {
  const oldStorage = localStorage.getItem(OLD_STORAGE_KEY);
  if (oldStorage) {
    try {
      const oldProperties = JSON.parse(oldStorage) as Property[];
      // Merge old custom properties with mockProperties
      const allProperties = [...mockProperties, ...oldProperties];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProperties));
      // Remove old storage key
      localStorage.removeItem(OLD_STORAGE_KEY);
    } catch (error) {
      console.error("Error migrating old storage:", error);
    }
  }
}

/**
 * Initialize properties storage with mockProperties if empty
 */
export function initializeProperties(): Property[] {
  // Check if migration is needed
  const hasNewStorage = localStorage.getItem(STORAGE_KEY);
  const hasOldStorage = localStorage.getItem(OLD_STORAGE_KEY);
  
  if (!hasNewStorage && hasOldStorage) {
    // Migrate from old format
    migrateFromOldStorage();
  }
  
  const stored = localStorage.getItem(STORAGE_KEY);
  
  if (!stored) {
    // First time - initialize with mockProperties
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockProperties));
    return [...mockProperties];
  }
  
  try {
    const parsed = JSON.parse(stored) as Property[];

    // Patch known bad/removed image URLs in existing stored data.
    let didPatch = false;
    const patched = parsed.map((p) => {
      if (p.id !== "prop-007") return p;
      const current = (p.image ?? "").trim();
      if (
        !current ||
        current.includes("photo-1600607687644-c7171b42498b") ||
        current.includes("photo-1600607687644-c7171b42498b?w=800") ||
        current.includes("photo-1522708323590-d24dbb6b0267")
      ) {
        didPatch = true;
        return { ...p, image: PATCHED_HARBOR_CONDO_IMAGE };
      }
      return p;
    });
    if (didPatch) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(patched));
    }

    // Ensure we always have at least mockProperties
    if (patched.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockProperties));
      return [...mockProperties];
    }
    return patched;
  } catch (error) {
    console.error("Error parsing properties from storage:", error);
    // Fallback to mockProperties if parsing fails
    localStorage.setItem(STORAGE_KEY, JSON.stringify(mockProperties));
    return [...mockProperties];
  }
}

/**
 * Get all properties from storage
 */
export function getAllProperties(): Property[] {
  return initializeProperties();
}

/**
 * Save all properties to storage
 */
export function saveAllProperties(properties: Property[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(properties));
}

/**
 * Add a new property
 */
export function addProperty(property: Property): void {
  const properties = getAllProperties();
  properties.push(property);
  saveAllProperties(properties);
}

/**
 * Update an existing property
 */
export function updateProperty(updatedProperty: Property): void {
  const properties = getAllProperties();
  const index = properties.findIndex((p) => p.id === updatedProperty.id);
  
  if (index !== -1) {
    properties[index] = updatedProperty;
    saveAllProperties(properties);
  }
}

/**
 * Delete a property by ID
 */
export function deleteProperty(propertyId: string): void {
  const properties = getAllProperties();
  const filtered = properties.filter((p) => p.id !== propertyId);
  saveAllProperties(filtered);
}

/**
 * Get a property by ID
 */
export function getPropertyById(id: string): Property | undefined {
  const properties = getAllProperties();
  return properties.find((p) => p.id === id);
}
