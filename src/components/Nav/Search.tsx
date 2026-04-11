"use client"
import TextField from "@/components/TextField.tsx"
import blem from "#/utilities/blem"
import { useStore } from "@nanostores/react"
import { pipe, path } from "ramda"
import { search } from "@/stores/search"
import { Search as MagIcon } from "lucide-react"
import Debug from "@/components/Debug"
import {
  type BemProps,
  bemifyProps,
  el,
  eventValue,
  blemEl,
} from "#/utilities/react"

const BASE = "Search"
const bem = blem(BASE)

const Search = () => {
  const $search = useStore(search)
  // const bom: BemProps = bemifyProps(bem)
  return (
    <div className={bem("")}>
      <TextField
        iconHead={<MagIcon className={bem("icon")} />}
        id="global-search"
        bem={bem}
        defaultValue={$search}
        onChange={pipe(eventValue, search.set)}
      />
    </div>
  )
}

export default Search
