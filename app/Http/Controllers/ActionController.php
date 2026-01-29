<?php

namespace App\Http\Controllers;

use App\Http\Resources\ActionResource;
use App\Models\Action;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ActionController extends Controller
{
    public function index()
    {
        $categories = Category::all();
        $query = Action::query();

        $actions = $query->with('category');
        $actions = ActionResource::collection($actions->paginate(15)->appends(request()->query()));
        return Inertia::render('action/Index', compact('categories', 'actions'));
    }

    public function store(Request $request)
    {
        $request->validate([
            'text' => 'required|string|max:255|unique:actions',
            'category_id' => 'required|exists:categories,id',
            'audio' => 'required|mimetypes:audio/mpeg, audio/ogg, audio/wav',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ]);

        $audio = $request->file('audio');
        $image = $request->file('image');

        $action = Action::create([
            'text' => $request->text,
            'category_id' => $request->category_id,
        ]);

        $audioFileName =  microtime() . str_replace(' ', '', $action->text) . '.' . $audio->getClientOriginalExtension();
        $imageFileName =  microtime() . str_replace(' ', '', $action->text) . '.' . $image->getClientOriginalExtension();
        Storage::disk('public')->putFileAs('audio', $audio, $audioFileName);
        Storage::disk('public')->putFileAs('images', $image, $imageFileName);

        $action->audio = $audioFileName;
        $action->image = $imageFileName;
        $action->save();

        return redirect()->route('action.index')->with('success', 'Action successfully saved');
    }

    public function update(Request $request, Action $action)
    {
        $request->validate([
            'text' => 'required|string|max:255|unique:actions,text,' . $action->id,
            'category_id' => 'required|exists:categories,id',
            'audio' => 'nullable|mimetypes:audio/mpeg, audio/ogg, audio/wav',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
        ]);

        $audio = $request->file('audio');
        $image = $request->file('image');

        $action->update([
            'text' => $request->text,
            'category_id' => $request->category_id,
        ]);

        if ($audio) {
            Storage::disk('public')->delete('audio/' . $action->audio);
            $audioFileName =  microtime() . str_replace(' ', '', $action->text) . '.' . $audio->getClientOriginalExtension();
            Storage::disk('public')->putFileAs('audio', $audio, $audioFileName);
            $action->audio = $audioFileName;
            $action->save();
        }

        if ($image) {
            Storage::disk('public')->delete('images/' . $action->image);
            $imageFileName =  microtime() . str_replace(' ', '', $action->text) . '.' . $image->getClientOriginalExtension();
            Storage::disk('public')->putFileAs('images', $image, $imageFileName);
            $action->image = $imageFileName;
            $action->save();
        }

        return redirect()->route('action.index')->with('success', 'Action successfully updated');
    }
}
