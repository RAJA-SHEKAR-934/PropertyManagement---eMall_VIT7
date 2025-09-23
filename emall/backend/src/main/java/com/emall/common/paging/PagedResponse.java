package com.emall.common.paging;

import java.util.List;

public record PagedResponse<T>(List<T> content, long totalElements, int pageNumber, int pageSize) {
}
