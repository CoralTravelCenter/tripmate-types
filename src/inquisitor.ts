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

export type OfferListShape = AppwriteDocRawColumns & {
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
    assignee_full_name: string;
    office_name: string;
    city: string;
    offers_count: number;
    min_check_in_date: string;
    max_check_in_date: string;
    offers_clicks: number;
};
