<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Concerns\HandlesUploads;
use App\Http\Controllers\Controller;
use App\Models\Background;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class BackgroundController extends Controller
{
    use HandlesUploads;

    public function index(): Response
    {
        return Inertia::render('Admin/Backgrounds/Index', [
            'backgrounds' => Background::orderBy('sort_order')
                ->get()
                ->map(fn (Background $b) => [
                    'id' => $b->id,
                    'title' => $b->title,
                    'is_active' => $b->is_active,
                    'sort_order' => $b->sort_order,
                    'image_url' => Storage::url($b->image_path),
                ]),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'image' => ['required', 'image', 'max:8192'],
            'is_active' => ['boolean'],
        ]);

        Background::create([
            'title' => $data['title'],
            'image_path' => $this->storeUpload($request, 'image', 'backgrounds'),
            'is_active' => $data['is_active'] ?? true,
            'sort_order' => (int) Background::max('sort_order') + 1,
        ]);

        return back()->with('success', 'Pozadí bylo nahráno.');
    }

    public function update(Request $request, Background $background): RedirectResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'is_active' => ['boolean'],
            'sort_order' => ['required', 'integer', 'min:0'],
        ]);

        $background->update($data);

        return back()->with('success', 'Pozadí bylo upraveno.');
    }

    public function destroy(Background $background): RedirectResponse
    {
        Storage::disk('public')->delete($background->image_path);
        $background->delete();

        return back()->with('success', 'Pozadí bylo smazáno.');
    }
}
