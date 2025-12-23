import React, { useState } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

const SearchBar = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query);
            setQuery('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative w-full max-w-md mx-auto">
            <input
                type="text"
                placeholder="Search for a city..."
                className="w-full py-3 pl-12 pr-4 text-gray-700 bg-white dark:bg-slate-800 dark:text-white rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <MagnifyingGlassIcon className="absolute left-4 top-3.5 h-6 w-6 text-gray-400" />
        </form>
    );
};

export default SearchBar;
