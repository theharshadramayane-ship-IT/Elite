export type Asset = {
  id: string;
  assetCode: string;
  name: string;
  type: string;
  location: string;
  condition: string;
  purchaseDate: string;
  purchaseCost: number;
  status: string;
  geoTag?: { lat: number; lng: number };
};

export type Maintenance = {
  id: string;
  assetId: string;
  type: string;
  priority: string;
  scheduledDate: string;
  status: string;
  estimatedCost: number;
};