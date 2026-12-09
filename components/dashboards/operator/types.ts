


export type FacilityVerificationStatus = "none" | "under_review" | "verified";

export interface OperatorFacility {
    id: string;
    operatorId: string;
    name: string;
    location: string;
    totalCapacityTons: number;
    weeklyPriceNaira: number;
    description?: string;
    photoUris: string[];
    verificationStatus: Exclude<FacilityVerificationStatus, "none">;
    submittedAt: string;
}

export interface RegisterFacilityInput {
    name: string;
    location: string;
    totalCapacityTons: number;
    weeklyPriceNaira: number;
    description?: string;
    photoUris: string[];
}