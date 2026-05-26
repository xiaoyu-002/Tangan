export interface PaginationParams {
  current: number;
  pageSize: number;
}

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
}
