<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Concerns\HandlesUploads;
use App\Http\Controllers\Controller;
use App\Models\Service;
use App\Models\ServiceCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    use HandlesUploads;

    public function index(): Response
    {
        return Inertia::render('Admin/Services/Index', [
            'services' => Service::with('category')
                ->orderBy('service_category_id')
                ->orderBy('sort_order')
                ->get()
                ->map(fn (Service $s) => [
                    'id' => $s->id,
                    'name' => $s->name,
                    'category' => $s->category?->name,
                    'price' => (float) $s->price,
                    'duration_minutes' => $s->duration_minutes,
                    'is_bookable' => $s->is_bookable,
                    'is_active' => $s->is_active,
                    'thumbnail_url' => $s->thumbnail_path ? Storage::url($s->thumbnail_path) : null,
                ]),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Services/Form', ['categories' => $this->categoryOptions()]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);
        $data['slug'] = Str::slug($data['name']).'-'.Str::lower(Str::random(5));
        $data['thumbnail_path'] = $this->storeUpload($request, 'thumbnail', 'services');
        $data['background_image_path'] = $this->storeUpload($request, 'background_image', 'services');

        Service::create($data);

        return redirect()->route('admin.services.index')->with('success', 'Služba byla vytvořena.');
    }

    public function edit(Service $service): Response
    {
        return Inertia::render('Admin/Services/Form', [
            'service' => [
                ...$service->only([
                    'id', 'service_category_id', 'name', 'short_description', 'description',
                    'currency', 'duration_minutes', 'is_bookable', 'is_active', 'sort_order',
                ]),
                'price' => (float) $service->price,
                'thumbnail_url' => $service->thumbnail_path ? Storage::url($service->thumbnail_path) : null,
                'background_url' => $service->background_image_path ? Storage::url($service->background_image_path) : null,
            ],
            'categories' => $this->categoryOptions(),
        ]);
    }

    public function update(Request $request, Service $service): RedirectResponse
    {
        $data = $this->validated($request);
        $data['thumbnail_path'] = $this->storeUpload($request, 'thumbnail', 'services', $service->thumbnail_path);
        $data['background_image_path'] = $this->storeUpload($request, 'background_image', 'services', $service->background_image_path);

        $service->update($data);

        return redirect()->route('admin.services.index')->with('success', 'Služba byla upravena.');
    }

    public function destroy(Service $service): RedirectResponse
    {
        foreach ([$service->thumbnail_path, $service->background_image_path] as $p) {
            if ($p) {
                Storage::disk('public')->delete($p);
            }
        }
        $service->delete();

        return redirect()->route('admin.services.index')->with('success', 'Služba byla smazána.');
    }

    private function categoryOptions(): array
    {
        return ServiceCategory::orderBy('sort_order')->get(['id', 'name'])
            ->map(fn (ServiceCategory $c) => ['value' => $c->id, 'label' => $c->name])
            ->all();
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'service_category_id' => ['required', 'exists:service_categories,id'],
            'name' => ['required', 'string', 'max:255'],
            'short_description' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'price' => ['required', 'numeric', 'min:0'],
            'currency' => ['required', 'string', 'size:3'],
            'duration_minutes' => ['nullable', 'integer', 'min:0'],
            'is_bookable' => ['boolean'],
            'is_active' => ['boolean'],
            'sort_order' => ['required', 'integer', 'min:0'],
            'thumbnail' => ['nullable', 'image', 'max:8192'],
            'background_image' => ['nullable', 'image', 'max:8192'],
        ]);

        unset($data['thumbnail'], $data['background_image']);

        return $data;
    }
}
