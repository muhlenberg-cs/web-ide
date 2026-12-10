// Muhlenberg fork: the user guide, shown in the app instead of as PDFs.
import asm from "./asm.md?raw";
import bitmap from "./bitmap.md?raw";
import chip from "./chip.md?raw";
import compiler from "./compiler.md?raw";
import cpu from "./cpu.md?raw";
import files from "./files.md?raw";
import vm from "./vm.md?raw";

export type GuideTopic =
  | "chip"
  | "cpu"
  | "asm"
  | "vm"
  | "compiler"
  | "bitmap"
  | "files";

export const GUIDE_TOPICS: {
  id: GuideTopic;
  icon: string;
  body: string;
}[] = [
  { id: "chip", icon: "memory", body: chip },
  { id: "cpu", icon: "developer_board", body: cpu },
  { id: "asm", icon: "list_alt", body: asm },
  { id: "vm", icon: "computer", body: vm },
  { id: "compiler", icon: "code", body: compiler },
  { id: "bitmap", icon: "grid_on", body: bitmap },
  { id: "files", icon: "folder_open", body: files },
];

/** The guide page for a tool's route, e.g. "chip"; files for anything else. */
export function topicFor(pathname: string): GuideTopic {
  return GUIDE_TOPICS.some((t) => t.id === pathname)
    ? (pathname as GuideTopic)
    : "files";
}
