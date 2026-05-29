"use client";

import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { categoryOptions, locationOptions } from "@/data/listings";
import Select from "./Select";

export default function SearchBar() {
  const [category, setCategory] = useState<string>(categoryOptions[0]);
  const [location, setLocation] = useState<string>(locationOptions[0]);

  // Search query logic is intentionally deferred to the directory build.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl bg-white/95 p-3 shadow-xl ring-1 ring-black/5 backdrop-blur-sm sm:rounded-full sm:p-2"
      role="search"
      aria-label="Find businesses"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch sm:gap-2">
        {/* Category */}
        <Select
          id="search-category"
          label="What are you looking for?"
          value={category}
          onChange={setCategory}
          options={categoryOptions}
          placeholder="What are you looking for?"
          icon={<Search size={18} />}
        />

        {/* Divider (desktop only) */}
        <span className="hidden w-px self-stretch bg-eden-cream-dark sm:block" aria-hidden="true" />

        {/* Location */}
        <Select
          id="search-location"
          label="Location"
          value={location}
          onChange={setLocation}
          options={locationOptions}
          icon={<MapPin size={18} />}
        />

        {/* Submit */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-eden-terracotta px-8 py-3.5 font-body text-sm font-bold text-white shadow-sm transition-all hover:bg-eden-terracotta-dark hover:shadow-md active:scale-[0.98] sm:rounded-full"
        >
          <Search size={18} aria-hidden="true" />
          Search
        </button>
      </div>
    </form>
  );
}
