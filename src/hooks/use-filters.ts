"use client";

import {
  useState,
  useMemo,
  useCallback,
} from "react";

import type {
  ActiveFilter,
  FilterState,
  FilterValue,
  FilterValues,
  UseFiltersOptions,
  UseFiltersReturn,
} from "@/components/ui/filters/types";

import {
  normalizeSearchQuery,
  cloneFilterValue,
  cloneFilterValues,
  getDefaultFilterValues,
  getEmptyFilterValue,
  getEmptyFilterValues,
  getActiveFilters,
  isEmptyFilterValue,
  removeActiveFilterValue,
  areFiltersEqual,
} from "@/components/ui/filters/filter-utils";

/* =========================================
   Reusable Filters Hook
========================================= */

export function useFilters<T>(
  options: UseFiltersOptions<T> = {}
): UseFiltersReturn<T> {
  const {
    data = [],
    definitions = [],
    defaultValues = {},
    defaultSearchQuery = "",
    defaultSortBy = "",
    searchFn,
    filterFn,
    sortFn,
    onChange,
  } = options;

  /* =========================================
     Initial Filter Values
  ========================================= */

  const initialValues = useMemo(
    () => ({
      ...getDefaultFilterValues(definitions),
      ...cloneFilterValues(defaultValues),
    }),
    [definitions, defaultValues]
  );

  /* =========================================
     Filter State
  ========================================= */

  const [state, setState] =
    useState<FilterState>(() => ({
      searchQuery: defaultSearchQuery,
      sortBy: defaultSortBy,
      values: cloneFilterValues(initialValues),
    }));

  const {
    searchQuery,
    sortBy,
    values,
  } = state;

  /* =========================================
     Update Combined State
  ========================================= */

  const updateState = useCallback(
    (nextState: FilterState) => {
      const hasChanged =
        nextState.searchQuery !== state.searchQuery ||
        nextState.sortBy !== state.sortBy ||
        !areFiltersEqual(
          nextState.values,
          state.values
        );

      if (!hasChanged) {
        return;
      }

      setState(nextState);

      onChange?.({
        searchQuery: nextState.searchQuery,
        sortBy: nextState.sortBy,
        values: cloneFilterValues(
          nextState.values
        ),
      });
    },
    [state, onChange]
  );

  /* =========================================
     Set Search Query
  ========================================= */

  const setSearchQuery = useCallback(
    (query: string) => {
      updateState({
        ...state,
        searchQuery: query,
      });
    },
    [state, updateState]
  );

  /* =========================================
     Set Sorting
  ========================================= */

  const setSortBy = useCallback(
    (value: string) => {
      updateState({
        ...state,
        sortBy: value,
      });
    },
    [state, updateState]
  );

  /* =========================================
     Set Individual Filter
  ========================================= */

  const setFilter = useCallback(
    (
      filterId: string,
      value: FilterValue
    ) => {
      const definition = definitions.find(
        (item) => item.id === filterId
      );

      if (definition?.disabled) {
        return;
      }

      updateState({
        ...state,

        values: {
          ...state.values,

          [filterId]: cloneFilterValue(value),
        },
      });
    },
    [definitions, state, updateState]
  );

  /* =========================================
     Set Multiple Filters
  ========================================= */

  const setFilters = useCallback(
    (nextValues: FilterValues) => {
      const updatedValues =
        cloneFilterValues(state.values);

      for (const [key, value] of Object.entries(
        nextValues
      )) {
        const definition = definitions.find(
          (item) => item.id === key
        );

        if (definition?.disabled) {
          continue;
        }

        updatedValues[key] =
          cloneFilterValue(value);
      }

      updateState({
        ...state,
        values: updatedValues,
      });
    },
    [definitions, state, updateState]
  );

  /* =========================================
     Get Individual Filter
  ========================================= */

  const getFilter = useCallback(
    (filterId: string): FilterValue => {
      return cloneFilterValue(
        state.values[filterId] ?? null
      );
    },
    [state.values]
  );

  /* =========================================
     Remove Individual Filter
  ========================================= */

  const removeFilter = useCallback(
    (filterId: string) => {
      const definition = definitions.find(
        (item) => item.id === filterId
      );

      if (
        definition?.required ||
        definition?.disabled ||
        definition?.clearable === false
      ) {
        return;
      }

      const nextValue = definition
        ? getEmptyFilterValue(definition)
        : null;

      updateState({
        ...state,

        values: {
          ...state.values,

          [filterId]: nextValue,
        },
      });
    },
    [definitions, state, updateState]
  );

  /* =========================================
     Remove Active Filter Chip
  ========================================= */

  const removeActiveFilter = useCallback(
    (filter: ActiveFilter) => {
      const nextValues =
        removeActiveFilterValue(
          state.values,
          filter,
          definitions
        );

      updateState({
        ...state,
        values: nextValues,
      });
    },
    [definitions, state, updateState]
  );

  /* =========================================
     Clear Search
  ========================================= */

  const clearSearch = useCallback(() => {
    updateState({
      ...state,
      searchQuery: "",
    });
  }, [state, updateState]);

  /* =========================================
     Clear Sorting
  ========================================= */

  const clearSort = useCallback(() => {
    updateState({
      ...state,
      sortBy: "",
    });
  }, [state, updateState]);

  /* =========================================
     Generate Clearable Filter Values
  ========================================= */

  const getClearedValues = useCallback(
    (): FilterValues => {
      const emptyValues =
        getEmptyFilterValues(definitions);

      const nextValues: FilterValues = {};

      const keys = new Set([
        ...Object.keys(state.values),
        ...Object.keys(emptyValues),
      ]);

      for (const key of keys) {
        const definition = definitions.find(
          (item) => item.id === key
        );

        const isProtected =
          definition?.required ||
          definition?.disabled ||
          definition?.clearable === false;

        nextValues[key] = isProtected
          ? cloneFilterValue(
              state.values[key] ??
                initialValues[key] ??
                null
            )
          : cloneFilterValue(
              emptyValues[key] ?? null
            );
      }

      return nextValues;
    },
    [
      definitions,
      state.values,
      initialValues,
    ]
  );

  /* =========================================
     Clear Filters
  ========================================= */

  const clearFilters = useCallback(() => {
    updateState({
      ...state,
      values: getClearedValues(),
    });
  }, [
    state,
    getClearedValues,
    updateState,
  ]);

  /* =========================================
     Clear All
  ========================================= */

  const clearAll = useCallback(() => {
    updateState({
      searchQuery: "",
      sortBy: "",
      values: getClearedValues(),
    });
  }, [
    getClearedValues,
    updateState,
  ]);

  /* =========================================
     Reset Filters to Defaults
  ========================================= */

  const resetFilters = useCallback(() => {
    updateState({
      ...state,
      values: cloneFilterValues(initialValues),
    });
  }, [
    state,
    initialValues,
    updateState,
  ]);

  /* =========================================
     Reset Entire Filter State
  ========================================= */

  const resetAll = useCallback(() => {
    updateState({
      searchQuery: defaultSearchQuery,

      sortBy: defaultSortBy,

      values: cloneFilterValues(initialValues),
    });
  }, [
    defaultSearchQuery,
    defaultSortBy,
    initialValues,
    updateState,
  ]);

  /* =========================================
     Normalize Search Query
  ========================================= */

  const normalizedSearchQuery = useMemo(
    () => normalizeSearchQuery(searchQuery),
    [searchQuery]
  );

  /* =========================================
     Apply Search and Filters
  ========================================= */

  const filteredData = useMemo(() => {
    let result = [...data];

    if (
      normalizedSearchQuery &&
      searchFn
    ) {
      result = result.filter((row) =>
        searchFn(
          row,
          normalizedSearchQuery
        )
      );
    }

    if (filterFn) {
      result = result.filter((row) =>
        filterFn(row, values)
      );
    }

    return result;
  }, [
    data,
    normalizedSearchQuery,
    searchFn,
    filterFn,
    values,
  ]);

  /* =========================================
     Apply Sorting
  ========================================= */

  const sortedData = useMemo(() => {
    if (!sortBy || !sortFn) {
      return filteredData;
    }

    return [...filteredData].sort(
      (firstRow, secondRow) =>
        sortFn(
          firstRow,
          secondRow,
          sortBy
        )
    );
  }, [
    filteredData,
    sortBy,
    sortFn,
  ]);

  /* =========================================
     Generate Active Filters
  ========================================= */

  const activeFilters = useMemo(
    () => getActiveFilters(
      definitions,
      values
    ),
    [definitions, values]
  );

  /* =========================================
     Filter Metadata
  ========================================= */

  const originalCount = data.length;

  const filteredCount =
    filteredData.length;

  const activeFilterCount =
    activeFilters.length;

  const hasSearch =
    normalizedSearchQuery.length > 0;

  const hasSort =
    sortBy.trim().length > 0;

  const hasFilterValues =
    Object.values(values).some(
      (value) =>
        !isEmptyFilterValue(value)
    );

  const isFiltered =
    hasSearch || hasFilterValues;

  /* =========================================
     Return Hook
  ========================================= */

  return {
    searchQuery,

    sortBy,

    values,

    filteredData,

    sortedData,

    originalCount,

    filteredCount,

    activeFilters,

    activeFilterCount,

    isFiltered,

    hasSearch,

    hasSort,

    setSearchQuery,

    setSortBy,

    setFilter,

    setFilters,

    getFilter,

    removeFilter,

    removeActiveFilter,

    clearSearch,

    clearSort,

    clearFilters,

    clearAll,

    resetFilters,

    resetAll,
  };
}