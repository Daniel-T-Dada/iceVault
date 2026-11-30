

export type CheckInStepNumber = 1 | 2 | 3 | 4;

export interface CheckInDetailsFormState {
    customerName: string;
    produceType: string;
    reservedQuantity: number;
    actualReceived: number;
    unit: string;
    attendantName: string;
    checkInDateTime: string;
    additionalNotes: string;
}

export type ProduceConditionRating = "good" | "fair" | "poor";

export interface ConditionOption {
    value: ProduceConditionRating;
    label: string;
    description: string;
}

export interface ConditionPhotoItem {
    id: string;
    label: string;
    uri?: string;
}

export interface CheckInConditionFormState {
    condition: ProduceConditionRating;
    conditionNotes: string;
    photos: ConditionPhotoItem[];
}