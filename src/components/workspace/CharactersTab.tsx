"use client";

import { useState } from "react";
import { Users, Plus, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface Character {
  id: string;
  name: string;
  role: string;
  description: string;
  traits: string[];
}

interface CharactersTabProps {
  projectId: string;
}

export default function CharactersTab({ projectId }: CharactersTabProps) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const addCharacter = () => {
    const newChar: Character = {
      id: crypto.randomUUID(),
      name: "",
      role: "",
      description: "",
      traits: [],
    };
    setCharacters([...characters, newChar]);
    setSelected(characters.length);
  };

  const updateCharacter = (index: number, field: keyof Character, value: string | string[]) => {
    const updated = [...characters];
    (updated[index] as any)[field] = value;
    setCharacters(updated);
  };

  const addTrait = (index: number) => {
    const updated = [...characters];
    updated[index].traits.push("");
    setCharacters(updated);
  };

  const deleteCharacter = (index: number) => {
    setCharacters(characters.filter((_, i) => i !== index));
    setSelected(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-ink-900">Characters</h2>
          <p className="text-sm text-ink-400 mt-1">Create and manage your book characters</p>
        </div>
        <Button variant="primary" size="sm" onClick={addCharacter}>
          <Plus className="h-4 w-4 mr-1.5" /> Add Character
        </Button>
      </div>

      {characters.length === 0 ? (
        <Card className="py-16 text-center">
          <div className="w-12 h-12 rounded-2xl bg-ink-100 flex items-center justify-center mx-auto mb-3">
            <Users className="h-6 w-6 text-ink-300" />
          </div>
          <p className="text-sm text-ink-400">No characters yet. Add your first character.</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={addCharacter}>
            <Plus className="h-4 w-4 mr-1.5" /> Add Character
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-2">
            {characters.map((char, i) => (
              <button key={char.id} onClick={() => setSelected(i)}
                className={`w-full text-left p-3 rounded-xl border transition-all ${
                  selected === i ? "border-brand-300 bg-brand-50" : "border-ink-200 bg-white hover:border-ink-300"
                }`}>
                <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center mb-2">
                  <span className="text-xs font-bold text-brand-700">{char.name?.[0] || "?"}</span>
                </div>
                <p className="text-sm font-medium text-ink-900 truncate">{char.name || "Unnamed Character"}</p>
                <p className="text-xs text-ink-400 truncate">{char.role || "No role set"}</p>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2">
            {selected !== null && (
              <Card>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-ink-900">Edit Character</h3>
                  <Button variant="ghost" size="sm" onClick={() => deleteCharacter(selected)}>
                    <Trash2 className="h-4 w-4 text-red-400" />
                  </Button>
                </div>
                <div className="space-y-4">
                  <Input label="Name" value={characters[selected]?.name || ""}
                    onChange={(e) => updateCharacter(selected, "name", e.target.value)} placeholder="Character name" />
                  <Input label="Role" value={characters[selected]?.role || ""}
                    onChange={(e) => updateCharacter(selected, "role", e.target.value)} placeholder="e.g. Protagonist, Villain" />
                  <div>
                    <label className="text-xs font-medium text-ink-500 mb-1 block">Description</label>
                    <textarea value={characters[selected]?.description || ""}
                      onChange={(e) => updateCharacter(selected, "description", e.target.value)}
                      placeholder="Describe your character..."
                      className="w-full min-h-[100px] p-3 rounded-xl border border-ink-200 text-sm resize-none focus:outline-none focus:border-brand-300 focus:ring-2 focus:ring-brand-500/20" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-medium text-ink-500">Traits</label>
                      <button onClick={() => addTrait(selected)} className="text-xs text-brand-600 hover:text-brand-700">+ Add Trait</button>
                    </div>
                    {characters[selected]?.traits?.map((trait, ti) => (
                      <div key={ti} className="flex items-center gap-2 mb-1">
                        <input value={trait} onChange={(e) => {
                          const updated = [...characters[selected].traits];
                          updated[ti] = e.target.value;
                          updateCharacter(selected, "traits", updated);
                        }} placeholder="e.g. Brave, Curious"
                          className="flex-1 h-9 rounded-lg border border-ink-200 px-3 text-sm focus:outline-none focus:border-brand-300" />
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}