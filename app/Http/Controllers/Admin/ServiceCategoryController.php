<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Concerns\HandlesUploads;
use App\Http\Controllers\Controller;
use App\Models\ServiceCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ServiceCategoryController extends Controller
{
    use HandlesUploads;

    public function index(): Response
    {
        return Inertia::render('Admin/ServiceCategories/Index', [
            'categories' => ServiceCategory::withCount('services')
                ->orderBy('sort_order')
                ->get()
                ->map(fn (ServiceCategory $c) => [
                    'id' => $c->id,
                    'name' => $c->name,
                    'slug' => $c->slug,
                    'icon' => $c->icon,
                    'sort_order' => $c->sort_order,
                    'is_active' => $c->is_active,
                    'services_count' => $c->services_count,
                    'thumbnail_url' => $c->thumbnail_path ? Storage::url($c->thumbnail_path) : null,
                    'background_url' => $c->background_image_path ? Storage::url($c->background_image_path) : null,
                ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/ServiceCategories/Form');
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['slug'] = Str::slug($data['name']);
        $data['thumbnail_path'] = $this->storeUpload($request, 'thumbnail', 'service-categories');
        $data['background_image_path'] = $this->storeUpload($request, 'background_image', 'service-categories');

        ServiceCategory::create($data);

        return redirect()->route('admin.service-categories.index')->with('success', 'Kategorie služeb byla vytvořena.');
    }

    public function edit(ServiceCategory $serviceCategory): Response
    {
        return Inertia::render('Admin/ServiceCategories/Form', [
            'category' => [
                ...$serviceCategory->only(['id', 'name', 'description', 'icon', 'sort_order', 'is_active']),
                'thumbnail_url' => $serviceCategory->thumbnail_path ? Storage::url($serviceCategory->thumbnail_path) : null,
                'background_url' => $serviceCategory->background_image_path ? Storage::url($serviceCategory->background_image_path) : null,
            ],
        ]);
    }

    public function update(Request $request, ServiceCategory $serviceCategory): RedirectResponse
    {
        $data = $this->validated($request, $serviceCategory);
        $data['slug'] = Str::slug($data['name']);
        $data['thumbnail_path'] = $this->storeUpload($request, 'thumbnail', 'service-categories', $serviceCategory->thumbnail_path);
        $data['background_image_path'] = $this->storeUpload($request, 'background_image', 'service-categories', $serviceCategory->background_image_path);

        $serviceCategory->update($data);

        return redirect()->route('admin.service-categories.index')->with('success', 'Kategorie služeb byla upravena.');
    }

    public function destroy(ServiceCategory $serviceCategory): RedirectResponse
    {
        foreach ([$serviceCategory->thumbnail_path, $serviceCategory->background_image_path] as $p) {
            if ($p) {
                Storage::disk('public')->delete($p);
            }
        }
        $serviceCategory->delete();

        return redirect()->route('admin.service-categories.index')->with('success', 'Kategorie služeb byla smazána.');
    }

    private function validated(Request $request, ?ServiceCategory $category = null): array
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:255', Rule::unique('service_categories', 'name')->ignore($category?->id)],
            'description' => ['nullable', 'string'],
            'icon' => ['nullable', 'string', 'max:64'],
            'sort_order' => ['required', 'integer', 'min:0'],
            'is_active' => ['boolean'],
            'thumbnail' => ['nullable', 'image', 'max:8192'],
            'background_image' => ['nullable', 'image', 'max:8192'],
        ]);

        unset($data['thumbnail'], $data['background_image']);

        return $data;
    }
}
