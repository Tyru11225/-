import { useSyncExternalStore } from "react";

type Listener = () => void;

let selectedFolder = "all";
let selectedNoteId: string | null = "1";
let searchQuery = "";

const listeners = new Set<Listener>();

function emit() {
  for (const l of listeners) l();
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setSelectedFolder(next: string) {
  selectedFolder = next;
  emit();
}

export function getSelectedFolder() {
  return selectedFolder;
}

export function useSelectedFolder() {
  return useSyncExternalStore(subscribe, getSelectedFolder);
}

export function setSelectedNoteId(next: string | null) {
  selectedNoteId = next;
  emit();
}

export function getSelectedNoteId() {
  return selectedNoteId;
}

export function useSelectedNoteId() {
  return useSyncExternalStore(subscribe, getSelectedNoteId);
}

export function setSearchQuery(next: string) {
  searchQuery = next;
  emit();
}

export function getSearchQuery() {
  return searchQuery;
}

export function useSearchQuery() {
  return useSyncExternalStore(subscribe, getSearchQuery);
}

