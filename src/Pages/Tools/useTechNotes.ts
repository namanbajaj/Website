import { useEffect, useState } from 'react';
import { cloneDeep } from 'lodash';
import { ToolCategory } from 'types/tool';
import { initialToolCategories } from './data';

const NOTES_API_URL = 'https://api.namanbajaj.com/fetchJSON?filename=languages_info.json';
const CACHE_TTL_MS = 86400000; // 24 hours
const CACHE_TIME_KEY = 'lastNoteFetchTime';
const CACHE_DATA_KEY = 'lastNoteFetch';

type TechNotesMap = Record<string, string[]>;

function applyNotesToCategories(
  baseCategories: ToolCategory[],
  notesData: TechNotesMap
): ToolCategory[] {
  const updated = cloneDeep(baseCategories);
  updated.forEach((category) => {
    category.data.forEach((tech) => {
      if (tech.technology in notesData) {
        tech.info = notesData[tech.technology];
      }
    });
  });
  return updated;
}

export function invalidateTechNotesCache(): void {
  localStorage.setItem(CACHE_TIME_KEY, (Date.now() - CACHE_TTL_MS - 1).toString());
}

export function useTechNotes(): ToolCategory[] {
  const [categories, setCategories] = useState<ToolCategory[]>(initialToolCategories);

  useEffect(() => {
    const rawTime = localStorage.getItem(CACHE_TIME_KEY);
    const cachedNotes = localStorage.getItem(CACHE_DATA_KEY);
    const lastFetchTime = rawTime ? parseInt(rawTime, 10) : NaN;
    const isCacheExpired =
      Number.isNaN(lastFetchTime) || Date.now() - lastFetchTime >= CACHE_TTL_MS;

    if (!cachedNotes || isCacheExpired) {
      fetch(NOTES_API_URL)
        .then((response) => response.json())
        .then((data) => {
          if ('Error' in data) {
            console.log('Error with fetch: ' + data.Error);
            return;
          }
          localStorage.setItem(CACHE_TIME_KEY, Date.now().toString());
          localStorage.setItem(CACHE_DATA_KEY, JSON.stringify(data));
          setCategories((prev) => applyNotesToCategories(prev, data));
        })
        .catch((err) => console.log(err));
    } else {
      const parsed: TechNotesMap = JSON.parse(cachedNotes);
      setCategories((prev) => applyNotesToCategories(prev, parsed));
    }
  }, []);

  return categories;
}
