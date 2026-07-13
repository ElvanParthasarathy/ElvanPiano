declare module 'soundfont-player' {
  export function instrument(
    ac: AudioContext,
    name: string,
    options?: any
  ): Promise<Player>;

  export interface Player {
    play: (note: string, time?: number, options?: any) => AudioNode;
    stop: () => void;
  }
}
