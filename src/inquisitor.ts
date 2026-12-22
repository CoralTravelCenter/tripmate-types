type Nullable<T> = {
    [P in keyof T]: T[P] | null;
};

type AppwriteDocRawColumns = {
    _id: number;
    _uid: string;
    _createdAt: Date;
    _updatedAt: Date;
    _permissions: string;
};

export type OfferListsShape = AppwriteDocRawColumns & {
    visible: Nullable<number>;
    idNumber: string;
    assigneeId: Nullable<string>;
    name: Nullable<string>;
    comments: Nullable<string>;
    options: Record<string, any>;
    validThrough: Nullable<number>;
    brandKey: string;
    priceValidThrough: Nullable<number>;
    customer: Nullable<string>;
    protected: Nullable<number>;
    web_hits: Nullable<number>;
    assigneeFullName: string;
    officeName: string;
    offersCount: number;
    minCheckInDate: string;
    maxCheckInDate: string;
    offerClicks: number;
};
