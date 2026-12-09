import type { SunburstNode } from "@/components/pui/sunburst/sunburst";

// Leaf values reproduce every path, value and share in the reference demo.

export const AUGUST: SunburstNode = {
  id: "all",
  label: "All teams",
  children: [
    {
      id: "platform",
      label: "Platform",
      children: [
        {
          id: "platform/compute",
          label: "Compute",
          children: [
            { id: "platform/compute/api-cluster", label: "api-cluster", value: 18_242 },
            { id: "platform/compute/batch-workers", label: "batch-workers", value: 9_417 },
            { id: "platform/compute/edge-cache", label: "edge-cache", value: 4_090 },
          ],
        },
        {
          id: "platform/storage",
          label: "Storage",
          children: [
            { id: "platform/storage/object-store", label: "object-store", value: 6_212 },
            { id: "platform/storage/backups", label: "backups", value: 2_124 },
          ],
        },
        {
          id: "platform/network",
          label: "Network",
          children: [
            { id: "platform/network/load-balancers", label: "load-balancers", value: 3_319 },
            { id: "platform/network/egress", label: "egress", value: 5_750 },
          ],
        },
      ],
    },
    {
      id: "data",
      label: "Data",
      children: [
        {
          id: "data/warehouse",
          label: "Warehouse",
          children: [
            { id: "data/warehouse/analytics-wh", label: "analytics-wh", value: 22_503 },
            { id: "data/warehouse/etl-jobs", label: "etl-jobs", value: 7_809 },
          ],
        },
        {
          id: "data/streaming",
          label: "Streaming",
          children: [
            { id: "data/streaming/event-bus", label: "event-bus", value: 6_432 },
            { id: "data/streaming/connectors", label: "connectors", value: 2_912 },
          ],
        },
        {
          id: "data/lake",
          label: "Lake",
          children: [
            { id: "data/lake/raw-zone", label: "raw-zone", value: 5_110 },
            { id: "data/lake/curated-zone", label: "curated-zone", value: 3_685 },
          ],
        },
      ],
    },
    {
      id: "ml",
      label: "ML",
      children: [
        {
          id: "ml/training",
          label: "Training",
          children: [
            { id: "ml/training/gpu-train", label: "gpu-train", value: 24_614 },
            { id: "ml/training/experiments", label: "experiments", value: 5_223 },
          ],
        },
        {
          id: "ml/inference",
          label: "Inference",
          children: [
            { id: "ml/inference/model-serving", label: "model-serving", value: 11_336 },
            { id: "ml/inference/embeddings", label: "embeddings", value: 3_421 },
          ],
        },
      ],
    },
    {
      id: "product",
      label: "Product",
      children: [
        {
          id: "product/web",
          label: "Web",
          children: [
            { id: "product/web/web-app", label: "web-app", value: 6_146 },
            { id: "product/web/previews", label: "previews", value: 2_436 },
          ],
        },
        {
          id: "product/mobile",
          label: "Mobile",
          children: [
            { id: "product/mobile/push-service", label: "push-service", value: 1_208 },
            { id: "product/mobile/api-gateway", label: "api-gateway", value: 3_920 },
          ],
        },
        {
          id: "product/search",
          label: "Search",
          children: [
            { id: "product/search/search-index", label: "search-index", value: 4_637 },
          ],
        },
      ],
    },
    {
      id: "security",
      label: "Security",
      children: [
        {
          id: "security/logging",
          label: "Logging",
          children: [
            { id: "security/logging/siem-logs", label: "siem-logs", value: 5_433 },
            { id: "security/logging/audit", label: "audit", value: 1_120 },
          ],
        },
        {
          id: "security/scanning",
          label: "Scanning",
          children: [
            { id: "security/scanning/code-scan", label: "code-scan", value: 1_638 },
            { id: "security/scanning/secrets", label: "secrets", value: 420 },
          ],
        },
      ],
    },
  ],
};

export const SEPTEMBER: SunburstNode = {
  id: "all",
  label: "All teams",
  children: [
    {
      id: "platform",
      label: "Platform",
      children: [
        {
          id: "platform/compute",
          label: "Compute",
          children: [
            { id: "platform/compute/api-cluster", label: "api-cluster", value: 18_921 },
            { id: "platform/compute/batch-workers", label: "batch-workers", value: 8_176 },
            { id: "platform/compute/edge-cache", label: "edge-cache", value: 4_291 },
          ],
        },
        {
          id: "platform/storage",
          label: "Storage",
          children: [
            { id: "platform/storage/object-store", label: "object-store", value: 6_469 },
            { id: "platform/storage/backups", label: "backups", value: 2_186 },
          ],
        },
        {
          id: "platform/network",
          label: "Network",
          children: [
            { id: "platform/network/load-balancers", label: "load-balancers", value: 3_335 },
            { id: "platform/network/egress", label: "egress", value: 6_422 },
          ],
        },
      ],
    },
    {
      id: "data",
      label: "Data",
      children: [
        {
          id: "data/warehouse",
          label: "Warehouse",
          children: [
            { id: "data/warehouse/analytics-wh", label: "analytics-wh", value: 23_863 },
            { id: "data/warehouse/etl-jobs", label: "etl-jobs", value: 7_144 },
          ],
        },
        {
          id: "data/streaming",
          label: "Streaming",
          children: [
            { id: "data/streaming/event-bus", label: "event-bus", value: 6_872 },
            { id: "data/streaming/connectors", label: "connectors", value: 3_046 },
          ],
        },
        {
          id: "data/lake",
          label: "Lake",
          children: [
            { id: "data/lake/raw-zone", label: "raw-zone", value: 5_381 },
            { id: "data/lake/curated-zone", label: "curated-zone", value: 3_753 },
          ],
        },
      ],
    },
    {
      id: "ml",
      label: "ML",
      children: [
        {
          id: "ml/training",
          label: "Training",
          children: [
            { id: "ml/training/gpu-train", label: "gpu-train", value: 38_880 },
            { id: "ml/training/experiments", label: "experiments", value: 6_882 },
          ],
        },
        {
          id: "ml/inference",
          label: "Inference",
          children: [
            { id: "ml/inference/model-serving", label: "model-serving", value: 12_056 },
            { id: "ml/inference/embeddings", label: "embeddings", value: 3_976 },
          ],
        },
      ],
    },
    {
      id: "product",
      label: "Product",
      children: [
        {
          id: "product/web",
          label: "Web",
          children: [
            { id: "product/web/web-app", label: "web-app", value: 6_261 },
            { id: "product/web/previews", label: "previews", value: 1_187 },
          ],
        },
        {
          id: "product/mobile",
          label: "Mobile",
          children: [
            { id: "product/mobile/push-service", label: "push-service", value: 1_255 },
            { id: "product/mobile/api-gateway", label: "api-gateway", value: 4_002 },
          ],
        },
        {
          id: "product/search",
          label: "Search",
          children: [
            { id: "product/search/search-index", label: "search-index", value: 4_893 },
          ],
        },
      ],
    },
    {
      id: "security",
      label: "Security",
      children: [
        {
          id: "security/logging",
          label: "Logging",
          children: [
            { id: "security/logging/siem-logs", label: "siem-logs", value: 5_610 },
            { id: "security/logging/audit", label: "audit", value: 1_140 },
          ],
        },
        {
          id: "security/scanning",
          label: "Scanning",
          children: [
            { id: "security/scanning/code-scan", label: "code-scan", value: 1_720 },
            { id: "security/scanning/secrets", label: "secrets", value: 430 },
          ],
        },
      ],
    },
  ],
};
