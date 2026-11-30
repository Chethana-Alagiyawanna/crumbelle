import type {
    ActiveFilter,
    DateRange,
    FilterDefinition,
    FilterValue,
    FilterValues,
    NumberRange,
    PriceRange,
    SortDirection,
  } from "./types";
  
  /* =========================================
     Default Constants
  ========================================= */
  
  export const DEFAULT_DEBOUNCE_DELAY = 300;
  
  export const DEFAULT_SEARCH_MIN_LENGTH = 1;
  
  export const EMPTY_DATE_RANGE: DateRange = {
    from: null,
    to: null,
  };
  
  export const EMPTY_NUMBER_RANGE: NumberRange = {
    min: null,
    max: null,
  };
  
  export const EMPTY_PRICE_RANGE: PriceRange = {
    min: null,
    max: null,
  };
  
  /* =========================================
     Search Normalization
  ========================================= */
  
  export function normalizeSearchQuery(
    value: string
  ): string {
    return value
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim()
      .replace(/\s+/g, " ");
  }
  
  /* =========================================
     Search Matching
  ========================================= */
  
  export function matchesSearch(
    value: unknown,
    query: string
  ): boolean {
    const normalizedQuery =
      normalizeSearchQuery(query);
  
    if (!normalizedQuery) {
      return true;
    }
  
    if (value === null || value === undefined) {
      return false;
    }
  
    const normalizedValue =
      normalizeSearchQuery(String(value));
  
    return normalizedValue.includes(
      normalizedQuery
    );
  }
  
  /* =========================================
     Multiple Field Search
  ========================================= */
  
  export function matchesAnySearch(
    values: unknown[],
    query: string
  ): boolean {
    if (!normalizeSearchQuery(query)) {
      return true;
    }
  
    return values.some((value) =>
      matchesSearch(value, query)
    );
  }
  
  /* =========================================
     Search Across Object Fields
  ========================================= */
  
  export function searchByFields<T>(
    row: T,
    fields: (keyof T)[],
    query: string
  ): boolean {
    return matchesAnySearch(
      fields.map((field) => row[field]),
      query
    );
  }
  
  /* =========================================
     Date Validation
  ========================================= */
  
  export function isValidDateString(
    value: unknown
  ): value is string {
    if (
      typeof value !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
      return false;
    }
  
    const date = new Date(
      `${value}T00:00:00.000Z`
    );
  
    return (
      Number.isFinite(date.getTime()) &&
      date.toISOString().slice(0, 10) === value
    );
  }
  
  /* =========================================
     Date Range Type Guard
  ========================================= */
  
  export function isDateRange(
    value: unknown
  ): value is DateRange {
    if (
      typeof value !== "object" ||
      value === null ||
      Array.isArray(value)
    ) {
      return false;
    }
  
    if (!("from" in value) || !("to" in value)) {
      return false;
    }
  
    return (
      (
        value.from === null ||
        isValidDateString(value.from)
      ) &&
      (
        value.to === null ||
        isValidDateString(value.to)
      )
    );
  }
  
  /* =========================================
     Number Range Type Guard
  ========================================= */
  
  export function isNumberRange(
    value: unknown
  ): value is NumberRange {
    if (
      typeof value !== "object" ||
      value === null ||
      Array.isArray(value)
    ) {
      return false;
    }
  
    if (!("min" in value) || !("max" in value)) {
      return false;
    }
  
    return (
      (
        value.min === null ||
        (
          typeof value.min === "number" &&
          Number.isFinite(value.min)
        )
      ) &&
      (
        value.max === null ||
        (
          typeof value.max === "number" &&
          Number.isFinite(value.max)
        )
      )
    );
  }
  
  /* =========================================
     Empty Filter Detection
  ========================================= */
  
  export function isEmptyFilterValue(
    value: FilterValue | undefined
  ): boolean {
    if (
      value === null ||
      value === undefined
    ) {
      return true;
    }
  
    if (typeof value === "string") {
      return value.trim().length === 0;
    }
  
    if (typeof value === "number") {
      return !Number.isFinite(value);
    }
  
    if (Array.isArray(value)) {
      return value.length === 0;
    }
  
    if (isDateRange(value)) {
      return (
        value.from === null &&
        value.to === null
      );
    }
  
    if (isNumberRange(value)) {
      return (
        value.min === null &&
        value.max === null
      );
    }
  
    if (typeof value === "object") {
      return true;
    }
  
    return false;
  }
  
  /* =========================================
     Clone Filter Value
  ========================================= */
  
  export function cloneFilterValue(
    value: FilterValue
  ): FilterValue {
    if (Array.isArray(value)) {
      if (
        value.every(
          (item) => typeof item === "number"
        )
      ) {
        return [...value] as number[];
      }
  
      return [...value] as string[];
    }
  
    if (isDateRange(value)) {
      return { ...value };
    }
  
    if (isNumberRange(value)) {
      return { ...value };
    }
  
    return value;
  }
  
  /* =========================================
     Clone Filter Values
  ========================================= */
  
  export function cloneFilterValues(
    values: FilterValues
  ): FilterValues {
    return Object.fromEntries(
      Object.entries(values).map(
        ([key, value]) => [
          key,
          cloneFilterValue(value),
        ]
      )
    );
  }
  
  /* =========================================
     Compare Filter Values
  ========================================= */
  
  export function areFilterValuesEqual(
    first: FilterValue | undefined,
    second: FilterValue | undefined
  ): boolean {
    if (
      isEmptyFilterValue(first) &&
      isEmptyFilterValue(second)
    ) {
      return true;
    }
  
    if (first === second) {
      return true;
    }
  
    if (
        Array.isArray(first) &&
        Array.isArray(second)
      ) {
        const firstSet = new Set<string | number>(first);
        const secondSet = new Set<string | number>(second);
      
        return (
          firstSet.size === secondSet.size &&
          [...firstSet].every((value) =>
            secondSet.has(value)
          )
        );
      }
  
    if (
      isDateRange(first) &&
      isDateRange(second)
    ) {
      return (
        first.from === second.from &&
        first.to === second.to
      );
    }
  
    if (
      isNumberRange(first) &&
      isNumberRange(second)
    ) {
      return (
        first.min === second.min &&
        first.max === second.max
      );
    }
  
    return false;
  }
  
  /* =========================================
     Compare Complete Filter States
  ========================================= */
  
  export function areFiltersEqual(
    first: FilterValues,
    second: FilterValues
  ): boolean {
    const keys = new Set([
      ...Object.keys(first),
      ...Object.keys(second),
    ]);
  
    return [...keys].every((key) =>
      areFilterValuesEqual(
        first[key],
        second[key]
      )
    );
  }
  
  /* =========================================
     Get Empty Value by Filter Type
  ========================================= */
  
  export function getEmptyFilterValue(
    definition: FilterDefinition
  ): FilterValue {
    switch (definition.type) {
      case "search":
      case "select":
      case "radio":
        return "";
  
      case "multi-select":
        return [];
  
      case "checkbox":
        return definition.options?.length
          ? []
          : null;
  
      case "date-range":
        return { ...EMPTY_DATE_RANGE };
  
      case "price-range":
      case "number-range":
        return { ...EMPTY_NUMBER_RANGE };
  
      case "boolean":
      case "custom":
      default:
        return null;
    }
  }
  
  /* =========================================
     Generate Default Filter Values
  ========================================= */
  
  export function getDefaultFilterValues(
    definitions: FilterDefinition[] = []
  ): FilterValues {
    return Object.fromEntries(
      definitions.map((definition) => [
        definition.id,
  
        definition.defaultValue !== undefined
          ? cloneFilterValue(
              definition.defaultValue
            )
          : getEmptyFilterValue(definition),
      ])
    );
  }
  
  /* =========================================
     Generate Empty Filter Values
  ========================================= */
  
  export function getEmptyFilterValues(
    definitions: FilterDefinition[] = []
  ): FilterValues {
    return Object.fromEntries(
      definitions.map((definition) => [
        definition.id,
        getEmptyFilterValue(definition),
      ])
    );
  }
  
  /* =========================================
     Remove Empty Filters
  ========================================= */
  
  export function removeEmptyFilters(
    values: FilterValues
  ): FilterValues {
    return Object.fromEntries(
      Object.entries(values).filter(
        ([, value]) =>
          !isEmptyFilterValue(value)
      )
    );
  }
  
  /* =========================================
     Count Active Filters
  ========================================= */
  
  export function countActiveFilters(
    values: FilterValues
  ): number {
    return Object.values(values).filter(
      (value) => !isEmptyFilterValue(value)
    ).length;
  }
  
  /* =========================================
     Toggle Multiple Selection
  ========================================= */
  
  export function toggleFilterOption<T extends string | number>(
    values: T[],
    option: T
  ): T[] {
    if (values.includes(option)) {
      return values.filter(
        (value) => value !== option
      );
    }
  
    return [...values, option];
  }
  
  /* =========================================
     Normalize Date Range
  ========================================= */
  
  export function normalizeDateRange(
    range: DateRange
  ): DateRange {
    let from = isValidDateString(range.from)
      ? range.from
      : null;
  
    let to = isValidDateString(range.to)
      ? range.to
      : null;
  
    if (from && to && from > to) {
      [from, to] = [to, from];
    }
  
    return { from, to };
  }
  
  /* =========================================
     Normalize Number Range
  ========================================= */
  
  export function normalizeNumberRange(
    range: NumberRange,
    minimum?: number,
    maximum?: number
  ): NumberRange {
    const lowerBound =
      typeof minimum === "number" &&
      Number.isFinite(minimum)
        ? minimum
        : -Infinity;
  
    const upperBound =
      typeof maximum === "number" &&
      Number.isFinite(maximum)
        ? maximum
        : Infinity;
  
    const lower = Math.min(
      lowerBound,
      upperBound
    );
  
    const upper = Math.max(
      lowerBound,
      upperBound
    );
  
    function clamp(
      value: number | null
    ): number | null {
      if (
        value === null ||
        !Number.isFinite(value)
      ) {
        return null;
      }
  
      return Math.min(
        Math.max(value, lower),
        upper
      );
    }
  
    let min = clamp(range.min);
    let max = clamp(range.max);
  
    if (
      min !== null &&
      max !== null &&
      min > max
    ) {
      [min, max] = [max, min];
    }
  
    return { min, max };
  }
  
  /* =========================================
     Normalize Price Range
  ========================================= */
  
  export function normalizePriceRange(
    range: PriceRange,
    minimum = 0,
    maximum?: number
  ): PriceRange {
    return normalizeNumberRange(
      range,
      minimum,
      maximum
    );
  }
  
  /* =========================================
     Number Range Matching
  ========================================= */
  
  export function matchesNumberRange(
    value: number,
    range: NumberRange
  ): boolean {
    const normalized =
      normalizeNumberRange(range);
  
    if (
      normalized.min === null &&
      normalized.max === null
    ) {
      return true;
    }
  
    if (!Number.isFinite(value)) {
      return false;
    }
  
    if (
      normalized.min !== null &&
      value < normalized.min
    ) {
      return false;
    }
  
    if (
      normalized.max !== null &&
      value > normalized.max
    ) {
      return false;
    }
  
    return true;
  }
  
  /* =========================================
     Convert Date to Local Date Key
  ========================================= */
  
  export function getDateKey(
    value: Date | string,
    timeZone = "Asia/Colombo"
  ): string | null {
    if (isValidDateString(value)) {
      return value;
    }
  
    const date =
      value instanceof Date
        ? value
        : new Date(value);
  
    if (!Number.isFinite(date.getTime())) {
      return null;
    }
  
    const parts = new Intl.DateTimeFormat(
      "en-CA",
      {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }
    ).formatToParts(date);
  
    const year = parts.find(
      (part) => part.type === "year"
    )?.value;
  
    const month = parts.find(
      (part) => part.type === "month"
    )?.value;
  
    const day = parts.find(
      (part) => part.type === "day"
    )?.value;
  
    if (!year || !month || !day) {
      return null;
    }
  
    return `${year}-${month}-${day}`;
  }
  
  /* =========================================
     Date Range Matching
  ========================================= */
  
  export function matchesDateRange(
    value: Date | string,
    range: DateRange,
    timeZone = "Asia/Colombo"
  ): boolean {
    const normalized =
      normalizeDateRange(range);
  
    if (!normalized.from && !normalized.to) {
      return true;
    }
  
    const dateKey = getDateKey(
      value,
      timeZone
    );
  
    if (!dateKey) {
      return false;
    }
  
    if (
      normalized.from &&
      dateKey < normalized.from
    ) {
      return false;
    }
  
    if (
      normalized.to &&
      dateKey > normalized.to
    ) {
      return false;
    }
  
    return true;
  }
  
  /* =========================================
     Single Selection Matching
  ========================================= */
  
  export function matchesSelect(
    value: string | number | boolean,
    selected: FilterValue
  ): boolean {
    if (isEmptyFilterValue(selected)) {
      return true;
    }
  
    if (
      typeof selected !== "string" &&
      typeof selected !== "number" &&
      typeof selected !== "boolean"
    ) {
      return false;
    }
  
    return String(value) === String(selected);
  }
  
  /* =========================================
     Multiple Selection Matching
  ========================================= */
  
  export function matchesMultiSelect(
    value: string | number,
    selected: string[] | number[]
  ): boolean {
    if (selected.length === 0) {
      return true;
    }
  
    return selected.some(
      (item) =>
        String(item) === String(value)
    );
  }
  
  /* =========================================
     Format Filter Date
  ========================================= */
  
  export function formatFilterDate(
    value: string
  ): string {
    if (!isValidDateString(value)) {
      return value;
    }
  
    return new Intl.DateTimeFormat(
      "en-LK",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }
    ).format(
      new Date(`${value}T00:00:00Z`)
    );
  }
  
  /* =========================================
     Format Number
  ========================================= */
  
  export function formatFilterNumber(
    value: number
  ): string {
    return new Intl.NumberFormat(
      "en-LK",
      {
        maximumFractionDigits: 2,
      }
    ).format(value);
  }
  
  /* =========================================
     Format Price
  ========================================= */
  
  export function formatFilterPrice(
    value: number,
    currency = "LKR"
  ): string {
    return new Intl.NumberFormat(
      "en-LK",
      {
        style: "currency",
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      }
    ).format(value);
  }
  
  /* =========================================
     Format Date Range
  ========================================= */
  
  export function formatDateRange(
    range: DateRange
  ): string {
    const { from, to } =
      normalizeDateRange(range);
  
    if (from && to) {
      if (from === to) {
        return formatFilterDate(from);
      }
  
      return (
        `${formatFilterDate(from)} – ` +
        formatFilterDate(to)
      );
    }
  
    if (from) {
      return `From ${formatFilterDate(from)}`;
    }
  
    if (to) {
      return `Until ${formatFilterDate(to)}`;
    }
  
    return "";
  }
  
  /* =========================================
     Format Number Range
  ========================================= */
  
  export function formatNumberRange(
    range: NumberRange,
    formatter: (
      value: number
    ) => string = formatFilterNumber
  ): string {
    const { min, max } =
      normalizeNumberRange(range);
  
    if (min !== null && max !== null) {
      if (min === max) {
        return formatter(min);
      }
  
      return (
        `${formatter(min)} – ` +
        formatter(max)
      );
    }
  
    if (min !== null) {
      return `From ${formatter(min)}`;
    }
  
    if (max !== null) {
      return `Up to ${formatter(max)}`;
    }
  
    return "";
  }
  
  /* =========================================
     Format Price Range
  ========================================= */
  
  export function formatPriceRange(
    range: PriceRange,
    currency = "LKR"
  ): string {
    return formatNumberRange(
      range,
      (value) =>
        formatFilterPrice(value, currency)
    );
  }
  
  /* =========================================
     Get Option Label
  ========================================= */
  
  export function getFilterOptionLabel(
    definition: FilterDefinition,
    value: string | number
  ): string {
    return (
      definition.options?.find(
        (option) =>
          option.value === String(value)
      )?.label ?? String(value)
    );
  }
  
  /* =========================================
     Format Filter Display Value
  ========================================= */
  
  export function formatFilterValue(
    definition: FilterDefinition,
    value: FilterValue
  ): string {
    if (isEmptyFilterValue(value)) {
      return "";
    }
  
    if (definition.formatValue) {
      return definition.formatValue(value);
    }
  
    if (isDateRange(value)) {
      return formatDateRange(value);
    }
  
    if (isNumberRange(value)) {
      return definition.type === "price-range"
        ? formatPriceRange(value)
        : formatNumberRange(value);
    }
  
    if (Array.isArray(value)) {
      return value
        .map((item) =>
          getFilterOptionLabel(
            definition,
            item
          )
        )
        .join(", ");
    }
  
    if (typeof value === "boolean") {
      return value ? "Yes" : "No";
    }
  
    if (
      typeof value === "string" ||
      typeof value === "number"
    ) {
      return getFilterOptionLabel(
        definition,
        value
      );
    }
  
    return "";
  }
  
  /* =========================================
     Generate Active Filter Chips
  ========================================= */
  
  export function getActiveFilters(
    definitions: FilterDefinition[],
    values: FilterValues
  ): ActiveFilter[] {
    const activeFilters: ActiveFilter[] = [];
  
    for (const definition of definitions) {
      const value = values[definition.id];
  
      if (
        definition.hidden ||
        isEmptyFilterValue(value)
      ) {
        continue;
      }
  
      const removable =
        definition.clearable !== false &&
        !definition.required &&
        !definition.disabled;
  
        if (Array.isArray(value)) {
            const uniqueValues = [
              ...new Set<string | number>(value),
            ];
  
        for (const item of uniqueValues) {
          activeFilters.push({
            id: `${definition.id}:${typeof item}:${item}`,
  
            filterId: definition.id,
  
            label: definition.label,
  
            displayValue:
              getFilterOptionLabel(
                definition,
                item
              ),
  
            value: item,
  
            removable,
  
            icon: definition.icon,
          });
        }
  
        continue;
      }
  
      activeFilters.push({
        id: definition.id,
  
        filterId: definition.id,
  
        label: definition.label,
  
        displayValue: formatFilterValue(
          definition,
          value
        ),
  
        value: cloneFilterValue(value),
  
        removable,
  
        icon: definition.icon,
      });
    }
  
    return activeFilters;
  }
  
  /* =========================================
     Remove Individual Active Filter
  ========================================= */
  
  export function removeActiveFilterValue(
    values: FilterValues,
    activeFilter: ActiveFilter,
    definitions: FilterDefinition[]
  ): FilterValues {
    const definition = definitions.find(
      (item) =>
        item.id === activeFilter.filterId
    );
  
    if (
      activeFilter.removable === false ||
      definition?.required ||
      definition?.disabled ||
      definition?.clearable === false
    ) {
      return values;
    }
  
    const currentValue =
      values[activeFilter.filterId];
  
    if (Array.isArray(currentValue)) {
      const remaining = currentValue.filter(
        (item) =>
          item !== activeFilter.value
      );
  
      return {
        ...values,
  
        [activeFilter.filterId]:
          remaining as string[] | number[],
      };
    }
  
    return {
      ...values,
  
      [activeFilter.filterId]: definition
        ? getEmptyFilterValue(definition)
        : null,
    };
  }
  
  /* =========================================
     Sortable Value
  ========================================= */
  
  export type FilterSortValue =
    | string
    | number
    | boolean
    | Date
    | null
    | undefined;
  
  /* =========================================
     Compare Sort Values
  ========================================= */
  
  export function compareFilterValues(
    first: FilterSortValue,
    second: FilterSortValue,
    direction: SortDirection = "asc"
  ): number {
    function isMissing(
      value: FilterSortValue
    ): boolean {
      return (
        value === null ||
        value === undefined ||
        (
          typeof value === "number" &&
          !Number.isFinite(value)
        ) ||
        (
          value instanceof Date &&
          !Number.isFinite(value.getTime())
        )
      );
    }
  
    const firstMissing = isMissing(first);
    const secondMissing = isMissing(second);
  
    if (firstMissing && secondMissing) {
      return 0;
    }
  
    if (firstMissing) {
      return 1;
    }
  
    if (secondMissing) {
      return -1;
    }
  
    let result: number;
  
    if (
      typeof first === "number" &&
      typeof second === "number"
    ) {
      result = first - second;
    } else if (
      first instanceof Date &&
      second instanceof Date
    ) {
      result =
        first.getTime() - second.getTime();
    } else if (
      typeof first === "boolean" &&
      typeof second === "boolean"
    ) {
      result =
        Number(first) - Number(second);
    } else {
      result = String(first).localeCompare(
        String(second),
        "en-LK",
        {
          numeric: true,
          sensitivity: "base",
        }
      );
    }
  
    return direction === "desc"
      ? -result
      : result;
  }
  
  /* =========================================
     Sort Data by Object Field
  ========================================= */
  
  export function sortByField<T>(
    data: T[],
    field: keyof T,
    direction: SortDirection = "asc"
  ): T[] {
    function getSortValue(
      value: unknown
    ): FilterSortValue {
      if (
        value === null ||
        value === undefined ||
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean" ||
        value instanceof Date
      ) {
        return value;
      }
  
      return undefined;
    }
  
    return [...data].sort(
      (first, second) =>
        compareFilterValues(
          getSortValue(first[field]),
          getSortValue(second[field]),
          direction
        )
    );
  }
  
  /* =========================================
     Format Filter Result Count
  ========================================= */
  
  export function formatFilterResultCount(
    filteredCount: number,
    totalCount: number,
    itemLabel = "records",
    singularItemLabel = "record"
  ): string {
    const filtered = Number.isFinite(filteredCount)
      ? Math.max(0, Math.floor(filteredCount))
      : 0;
  
    const total = Number.isFinite(totalCount)
      ? Math.max(0, Math.floor(totalCount))
      : 0;
  
    const formatter =
      new Intl.NumberFormat("en-LK");
  
    const label =
      total === 1
        ? singularItemLabel
        : itemLabel;
  
    if (filtered === total) {
      return (
        `Showing ${formatter.format(total)} ` +
        label
      );
    }
  
    return (
      `Showing ${formatter.format(filtered)} ` +
      `of ${formatter.format(total)} ${label}`
    );
  }