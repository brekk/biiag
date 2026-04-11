"use client";
import blem from "#/utilities/blem";
import { useStore } from "@nanostores/react";
import { search } from "@/stores/search";
import Debug from "@/components/Debug";

const bem = blem("Search");

const Search = () => {
  const $search = useStore(search);
  return (
    <div className={bem("")}>
      <label htmlFor="global-search" className={bem("label", "search")}>
        Search
      </label>
      <input
        id="global-search"
        className={bem("input")}
        type="text"
        defaultValue={$search}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          search.set(e.target.value)
        }
      />
      <Debug open {...{ $search }} />
    </div>
  );
};

export default Search;
