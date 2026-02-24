<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreNoteRequest;
use App\Http\Requests\UpdateNoteRequest;
use App\Models\Note;
use Inertia\Inertia;

class NoteController extends Controller
{
    public function index()
    {
        $notes = Note::latest('updated_at')->get();

        return Inertia::render('Notebook/Index', [
            'notes' => $notes,
            'currentNoteId' => null,
        ]);
    }

    public function show(Note $note)
    {
        $notes = Note::latest('updated_at')->get();

        return Inertia::render('Notebook/Index', [
            'notes' => $notes,
            'currentNoteId' => $note->id,
        ]);
    }

    public function store(StoreNoteRequest $request)
    {
        $note = Note::create($request->validated());

        return redirect()->route('notes.show', $note)->with('success', 'Note created.');
    }

    public function update(UpdateNoteRequest $request, Note $note)
    {
        $note->update($request->validated());

        return back()->with('success', 'Note updated.');
    }

    public function destroy(Note $note)
    {
        $note->delete();

        return redirect()->route('notes.index')->with('success', 'Note deleted.');
    }
}
