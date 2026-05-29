<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Concerns\HandlesUploads;
use App\Http\Controllers\Controller;
use App\Models\MenuCategory;
use App\Models\MenuItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class MenuItemController extends Controller
{
    use HandlesUploads;

    public function index(): Response
    {
        return Inertia::render('Admin/MenuItems/Index', [
            'items' => MenuItem::with('category')
                ->orderBy('menu_category_id')
                ->orderBy('sort_order')
                ->get()
                ->map(fn (MenuItem $i) => [
                    'id' => $i->id,
                    'name' => $i->name,
                    'category' => $i->category?->name,
                    'price' => (float) $i->price,
                    'is_available' => $i->is_available,
                    'is_vegetarian' => $i->is_vegetarian,
                    'is_vegan' => $i->is_vegan,
                    'is_gluten_free' => $i->is_gluten_free,
                    'image_url' => $i->image_path ? Storage::url($i->image_path) : null,
                ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/MenuItems/Form', ['categories' => $this->categoryOptions()]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['image_path'] = $this->storeUpload($request, 'image', 'menu');

        MenuItem::create($data);

        return redirect()->route('admin.menu-items.index')->with('success', 'Položka jídelníčku byla vytvořena.');
    }

    public function edit(MenuItem $menuItem): Response
    {
        return Inertia::render('Admin/MenuItems/Form', [
            'item' => [
                ...$menuItem->only([
                    'id', 'menu_category_id', 'name', 'description', 'currency',
                    'is_vegetarian', 'is_vegan', 'is_gluten_free', 'is_available', 'sort_order',
                ]),
                'price' => (float) $menuItem->price,
                'allergens' => $menuItem->allergens ?? [],
                'image_url' => $menuItem->image_path ? Storage::url($menuItem->image_path) : null,
            ],
            'categories' => $this->categoryOptions(),
        ]);
    }

    public function update(Request $request, MenuItem $menuItem): RedirectResponse
    {
        $data = $this->validated($request);
        $data['image_path'] = $this->storeUpload($request, 'image', 'menu', $menuItem->image_path);

        $menuItem->update($data);

        return redirect()->route('admin.menu-items.index')->with('success', 'Položka jídelníčku byla upravena.');
    }

    public function destroy(MenuItem $menuItem): RedirectResponse
    {
        if ($menuItem->image_path) {
            Storage::disk('public')->delete($menuItem->image_path);
        }
        $menuItem->delete();

        return redirect()->route('admin.menu-items.index')->with('success', 'Položka jídelníčku byla smazána.');
    }

    private function categoryOptions(): array
    {
        return MenuCategory::orderBy('sort_order')->get(['id', 'name'])
            ->map(fn (MenuCategory $c) => ['value' => $c->id, 'label' => $c->name])
            ->all();
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'menu_category_id' => ['required', 'exists:menu_categories,id'],
            'name' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'price' => ['required', 'numeric', 'min:0'],
            'currency' => ['required', 'string', 'size:3'],
            'allergens' => ['nullable', 'array'],
            'allergens.*' => ['string', 'max:64'],
            'is_vegetarian' => ['boolean'],
            'is_vegan' => ['boolean'],
            'is_gluten_free' => ['boolean'],
            'is_available' => ['boolean'],
            'sort_order' => ['required', 'integer', 'min:0'],
            'image' => ['nullable', 'image', 'max:8192'],
        ]);

        $data['allergens'] = array_values(array_filter($data['allergens'] ?? []));
        unset($data['image']);

        return $data;
    }
}
