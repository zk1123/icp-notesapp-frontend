import { Actor, HttpAgent } from "@dfinity/agent";

const idlFactory = ({ IDL }) => {
  const Note = IDL.Record({
    id: IDL.Nat,
    content: IDL.Text,
  });

  return IDL.Service({
    addNote: IDL.Func([IDL.Text], [IDL.Nat], []),
    getNotes: IDL.Func([], [IDL.Vec(Note)], ["query"]),
    deleteNote: IDL.Func([IDL.Nat], [IDL.Bool], []),
    getNoteCount: IDL.Func([], [IDL.Nat], ["query"]),
  });
};

const CANISTER_ID = "blsrs-5qaaa-aaaag-aulla-cai";

export const createNotesActor = async () => {
  const agent = await HttpAgent.create({
    host: "https://icp0.io",
  });

  return Actor.createActor(idlFactory, {
    agent,
    canisterId: CANISTER_ID,
  });
};