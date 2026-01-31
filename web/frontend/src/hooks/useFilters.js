import { useState, useCallback, useEffect } from 'react';

export const useFilters = () => {
  const [queryValue, setQueryValue] = useState('');
  const [generationType, setGenerationType] = useState([]);
  const [status, setStatus] = useState([]);
  const [timeRange, setTimeRange] = useState('all');
  const [sortSelected, setSortSelected] = useState(['date desc']);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage] = useState(null);
  const [filters, setFilters] = useState({});

  const isValidValue = (value) => {
    if (value === null || value === undefined) return false;
    if (Array.isArray(value) && value.length === 0) return false;
    if (value === '') return false;
    return true;
  };

  useEffect(() => {
    const newFilters = {};

    const isDefaultValues =
      queryValue === '' &&
      generationType.length === 0 &&
      status.length === 0 &&
      timeRange === 'all' &&
      sortSelected[0] === 'date desc' &&
      currentPage === 1 &&
      perPage === null;

    if (isDefaultValues) {
      setFilters({});
      return;
    }

    if (isValidValue(sortSelected?.[0])) {
      newFilters.sort = sortSelected[0].replace(' ', '_');
    }

    if (isValidValue(queryValue)) {
      newFilters.search = queryValue;
    }

    if (isValidValue(generationType) && generationType.length === 1) {
      newFilters.generation_type = generationType[0];
    }

    if (isValidValue(status) && status.length === 1) {
      newFilters.status = status[0];
    }

    if (isValidValue(timeRange)) {
      newFilters.time_range = timeRange;
    }

    if (isValidValue(currentPage)) {
      newFilters.page = currentPage;
    }

    if (isValidValue(perPage)) {
      newFilters.per_page = perPage;
    }

    setFilters(newFilters);
  }, [
    queryValue,
    generationType,
    status,
    timeRange,
    sortSelected,
    currentPage,
    perPage,
  ]);

  const handleGenerationTypeChange = useCallback((value) => {
    setGenerationType(value);
    setCurrentPage(1);
  }, []);

  const handleStatusChange = useCallback((value) => {
    setStatus(value);
    setCurrentPage(1);
  }, []);

  const handleTimeRangeChange = useCallback((value) => {
    setTimeRange(value);
    setCurrentPage(1);
  }, []);

  const handleFiltersQueryChange = useCallback((value) => {
    setQueryValue(value);
    setCurrentPage(1);
  }, []);

  const handleGenerationTypeRemove = useCallback(() => {
    setGenerationType([]);
    setCurrentPage(1);
  }, []);

  const handleStatusRemove = useCallback(() => {
    setStatus([]);
    setCurrentPage(1);
  }, []);

  const handleTimeRangeRemove = useCallback(() => {
    setTimeRange('all');
    setCurrentPage(1);
  }, []);

  const handleQueryValueRemove = useCallback(() => {
    setQueryValue('');
    setCurrentPage(1);
  }, []);

  const handleFiltersClearAll = useCallback(() => {
    handleGenerationTypeRemove();
    handleStatusRemove();
    handleTimeRangeRemove();
    handleQueryValueRemove();
    setSortSelected(['date desc']);
    setCurrentPage(1);
  }, [
    handleGenerationTypeRemove,
    handleStatusRemove,
    handleTimeRangeRemove,
    handleQueryValueRemove,
  ]);

  return {
    queryValue,
    generationType,
    status,
    timeRange,
    sortSelected,
    currentPage,
    filters,
    handleGenerationTypeChange,
    handleStatusChange,
    handleTimeRangeChange,
    handleFiltersQueryChange,
    handleGenerationTypeRemove,
    handleStatusRemove,
    handleTimeRangeRemove,
    handleQueryValueRemove,
    handleFiltersClearAll,
    setSortSelected,
    setCurrentPage,
  };
};
