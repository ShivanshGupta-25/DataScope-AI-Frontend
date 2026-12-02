export interface Dataset {
  id: string;
  name: string;
  original_filename: string;

  row_count: number;
  column_count: number;

  health_score: number;
  created_at: string;
}

export interface NumericSummary {
  count: number;
  sum: number | null;
  mean: number | null;
  median: number | null;
  min: number | null;
  max: number | null;
  std: number | null;
}

export interface DatasetProfile {
  health_score: number;

  missing_cells: number;
  missing_percentage: number;

  duplicate_rows: number;

  missing_by_column: Record<string, number>;
  data_types: Record<string, string>;
}

export interface DatasetAnalytics {
  numeric_summary: Record<string, NumericSummary>;

  top_categories: Record<
    string,
    {
      value: string;
      count: number;
    }[]
  >;
}

export interface DatasetDetails extends Dataset {
  profile: DatasetProfile;
  analytics: DatasetAnalytics;
}