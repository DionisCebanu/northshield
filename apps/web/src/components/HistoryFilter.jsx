import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

function HistoryFilter({ activeFilter, onFilterChange }) {
  return (
    <div className="w-full overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0">
      <Tabs value={activeFilter} onValueChange={onFilterChange} className="w-full min-w-max">
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="All">All</TabsTrigger>
          <TabsTrigger value="Sent">Sent</TabsTrigger>
          <TabsTrigger value="Request">Requests</TabsTrigger>
          <TabsTrigger value="Completed">Completed</TabsTrigger>
          <TabsTrigger value="Pending">Pending</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}

export default HistoryFilter;