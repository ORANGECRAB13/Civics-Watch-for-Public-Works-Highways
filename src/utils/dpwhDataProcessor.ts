// Utility to process DPWH data from JSON files
export interface DPWHProject {
  id: string;
  title: string;
  type: 'Road Construction' | 'Bridge Construction' | 'Road Improvement' | 'Other';
  status: 'Completed' | 'In Progress' | 'Planning' | 'Unknown';
  location: {
    latitude: number;
    longitude: number;
  };
  description: string;
  budget?: string;
  startDate?: string;
  expectedCompletion?: string;
  contractor?: string;
  progress: number;
  // Additional DPWH specific fields
  region?: string;
  province?: string;
  municipality?: string;
  barangay?: string;
  roadClass?: string;
  length?: number;
  condition?: string;
}

// Convert DPWH bridge data to our format
export function processBridgeData(bridgeData: any[]): DPWHProject[] {
  return bridgeData.map((bridge, index) => {
    // Convert UTM coordinates to lat/lng (you may need to adjust this conversion)
    const latitude = convertUTMToLatLng(bridge.latitude, bridge.longitude).lat;
    const longitude = convertUTMToLatLng(bridge.latitude, bridge.longitude).lng;
    
    return {
      id: `bridge_${bridge.attributes?.BRIDGE_ID || index}`,
      title: bridge.attributes?.BR_NAME || `Bridge ${index + 1}`,
      type: 'Bridge Construction',
      status: getStatusFromCondition(bridge.attributes?.CONDITION),
      location: { latitude, longitude },
      description: `${bridge.attributes?.BR_LENGTH || 'Unknown'}m ${bridge.attributes?.BR_TYPE1 || 'bridge'} bridge in ${bridge.attributes?.MUNICIPAL || 'Unknown municipality'}`,
      budget: undefined, // Not available in bridge data
      startDate: bridge.attributes?.Actual_Year ? `${bridge.attributes.Actual_Year}-01-01` : undefined,
      expectedCompletion: undefined,
      contractor: undefined,
      progress: getProgressFromCondition(bridge.attributes?.CONDITION),
      region: bridge.attributes?.REGION,
      province: bridge.attributes?.PROVINCE,
      municipality: bridge.attributes?.MUNICIPAL,
      barangay: bridge.attributes?.BRGY,
      roadClass: bridge.attributes?.ROAD_SEC_CLASS,
      length: bridge.attributes?.BR_LENGTH,
      condition: bridge.attributes?.CONDITION,
    };
  });
}

// Convert DPWH road data to our format
export function processRoadData(roadData: any[]): DPWHProject[] {
  return roadData.map((road, index) => {
    // Convert UTM coordinates to lat/lng (you may need to adjust this conversion)
    const latitude = convertUTMToLatLng(road.latitude, road.longitude).lat;
    const longitude = convertUTMToLatLng(road.latitude, road.longitude).lng;
    
    return {
      id: `road_${road.attributes?.SECTION_ID || index}`,
      title: road.attributes?.ROAD_NAME || `Road Section ${index + 1}`,
      type: 'Road Construction',
      status: 'In Progress', // Default status for roads
      location: { latitude, longitude },
      description: `${road.attributes?.ROAD_SEC_CLASS || 'Unknown class'} road in ${road.attributes?.MUNICIPAL || 'Unknown municipality'}`,
      budget: undefined,
      startDate: undefined,
      expectedCompletion: undefined,
      contractor: undefined,
      progress: 50, // Default progress
      region: road.attributes?.REGION,
      province: road.attributes?.PROVINCE,
      municipality: road.attributes?.MUNICIPAL,
      barangay: road.attributes?.BRGY,
      roadClass: road.attributes?.ROAD_SEC_CLASS,
      length: road.attributes?.SEC_LENGTH,
    };
  });
}

// Helper function to convert UTM coordinates to lat/lng
// Note: This is a simplified conversion. You may need a proper UTM conversion library
function convertUTMToLatLng(utmX: number, utmY: number): { lat: number; lng: number } {
  // This is a placeholder conversion. You should use a proper UTM conversion library
  // For now, we'll use a rough approximation for the Philippines
  const lat = (utmY - 200000) / 111320 + 14.5; // Rough conversion for Philippines
  const lng = (utmX - 500000) / (111320 * Math.cos(lat * Math.PI / 180)) + 121;
  
  return { lat, lng };
}

// Helper function to determine status from condition
function getStatusFromCondition(condition: string): 'Completed' | 'In Progress' | 'Planning' | 'Unknown' {
  if (!condition) return 'Unknown';
  
  const conditionLower = condition.toLowerCase();
  if (conditionLower.includes('good') || conditionLower.includes('excellent')) {
    return 'Completed';
  } else if (conditionLower.includes('fair') || conditionLower.includes('poor')) {
    return 'In Progress';
  } else {
    return 'Unknown';
  }
}

// Helper function to determine progress from condition
function getProgressFromCondition(condition: string): number {
  if (!condition) return 0;
  
  const conditionLower = condition.toLowerCase();
  if (conditionLower.includes('good') || conditionLower.includes('excellent')) {
    return 100;
  } else if (conditionLower.includes('fair')) {
    return 75;
  } else if (conditionLower.includes('poor')) {
    return 25;
  } else {
    return 50;
  }
}

// Function to load and process DPWH data
export async function loadDPWHData(): Promise<DPWHProject[]> {
  try {
    // Load bridge data
    const bridgeResponse = await fetch('../Civics-Watch-for-Public-Works-Highways/dataBase/bridges_dpwh.json');
    const bridgeData = await bridgeResponse.json();
    const processedBridges = processBridgeData(bridgeData.slice(0, 100)); // Limit to first 100 for performance
    
    // Load road data
    const roadResponse = await fetch('../Civics-Watch-for-Public-Works-Highways/dataBase/roads_dpwh.json');
    const roadData = await roadResponse.json();
    const processedRoads = processRoadData(roadData.slice(0, 100)); // Limit to first 100 for performance
    
    return [...processedBridges, ...processedRoads];
  } catch (error) {
    console.error('Error loading DPWH data:', error);
    return [];
  }
}
