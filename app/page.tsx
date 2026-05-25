"use client";

import { useMemo, useState } from "react";
import { tiles } from "../data/tiles";

export default function Home() {
  const [selectedTiles, setSelectedTiles] = useState<number[]>([]);

  const addTile = (id: number) => {
    const currentCount = selectedTiles.filter(
      (tileId) => tileId === id
    ).length;

    // Maximum 2 exemplaires du même biome
    if (currentCount >= 2) {
      return;
    }

    // Maximum 8 tuiles au total
    if (selectedTiles.length >= 8) {
      return;
    }

    setSelectedTiles([...selectedTiles, id]);
  };

  const removeTile = (id: number) => {
    const index = selectedTiles.lastIndexOf(id);

    if (index === -1) return;

    const updated = [...selectedTiles];
    updated.splice(index, 1);

    setSelectedTiles(updated);
  };

  const selected = selectedTiles.map(
    (id) => tiles.find((tile) => tile.id === id)!
  );

  const scores = useMemo(() => {
    return selected.reduce(
      (acc, tile) => {
        acc.finance += tile.finance;
        acc.politics += tile.politics;
        acc.society += tile.society;
        acc.international += tile.international;

        return acc;
      },
      {
        finance: 0,
        politics: 0,
        society: 0,
        international: 0,
      }
    );
  }, [selected]);

  const renderScale = (
    labelLeft: string,
    labelRight: string,
    value: number
  ) => {
    const clampedValue = Math.max(-8, Math.min(8, value));
    const position = clampedValue + 8;

    return (
      <div className="mb-8">
        <div className="flex justify-between mb-2 text-sm font-bold">
          <span>{labelLeft}</span>
          <span>{labelRight}</span>
        </div>

        <div className="relative h-16 bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-between px-3 text-xs text-slate-400">
            {Array.from({ length: 17 }).map((_, i) => (
              <span key={i}>{i - 8}</span>
            ))}
          </div>

          <div
            className="absolute top-1/2 -translate-y-1/2 text-3xl transition-all duration-300"
            style={{
              left: `calc(${(position / 16) * 100}% - 12px)`,
            }}
          >
            🔵
          </div>
        </div>

        <div className="text-center mt-2 font-bold text-lg">
          Score : {value}
        </div>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        Géopolitique — Calculateur
      </h1>

      <h2 className="text-2xl mb-6">
        Sélection des biomes ({selectedTiles.length}/8)
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {tiles.map((tile) => {
          const count = selectedTiles.filter(
            (tileId) => tileId === tile.id
          ).length;

          return (
            <div
              key={tile.id}
              className="bg-slate-800 border border-slate-700 rounded-xl p-4"
            >
              <h3 className="text-xl font-bold mb-3">
                {tile.name}
              </h3>

              <div className="text-sm space-y-1 mb-4">
                <p>💰 Finance : {tile.finance}</p>
                <p>🏛 Politique : {tile.politics}</p>
                <p>👥 Société : {tile.society}</p>
                <p>🌍 International : {tile.international}</p>
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={() => removeTile(tile.id)}
                  className="bg-red-600 hover:bg-red-500 px-3 py-1 rounded-lg font-bold"
                >
                  −
                </button>

                <span className="font-bold text-lg">
                  {count}/2
                </span>

                <button
                  onClick={() => addTile(tile.id)}
                  className="bg-green-600 hover:bg-green-500 px-3 py-1 rounded-lg font-bold"
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-800 rounded-2xl p-6 max-w-md mb-12">
        <h2 className="text-2xl font-bold mb-4">
          Scores du plateau
        </h2>

        <div className="space-y-2 text-lg">
          <p>💰 Finance : {scores.finance}</p>
          <p>🏛 Politique : {scores.politics}</p>
          <p>👥 Société : {scores.society}</p>
          <p>🌍 International : {scores.international}</p>
        </div>
      </div>

      <div className="max-w-5xl">
        <h2 className="text-3xl font-bold mb-8">
          Orientation idéologique
        </h2>

        {renderScale(
          "Dirigisme",
          "Libéralisme",
          scores.finance
        )}

        {renderScale(
          "Autoritarisme",
          "Démocratie",
          scores.politics
        )}

        {renderScale(
          "Conservatisme",
          "Progressisme",
          scores.society
        )}

        {renderScale(
          "Isolationnisme",
          "Internationalisme",
          scores.international
        )}
      </div>
    </main>
  );
}