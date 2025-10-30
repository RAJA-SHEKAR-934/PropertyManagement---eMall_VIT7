package com.emall.modules.reports.dto;

import java.util.Map;

public record ReportSummary(
    Double totalValue,
    Double changeFromPrevious,
    Double changePercentage,
    String trend,
    Map<String, String> additionalMetrics
) {}
