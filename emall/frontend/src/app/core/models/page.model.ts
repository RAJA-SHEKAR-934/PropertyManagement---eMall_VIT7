export interface PagedResponse<T> {
  content: T[];
  totalElements: number;
  pageNumber: number;
  pageSize: number;
}
