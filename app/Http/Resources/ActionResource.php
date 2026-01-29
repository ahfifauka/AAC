<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ActionResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'text' => $this->text,
            'category_id' => $this->category_id,
            'category' => $this->category->category,
            'audio' => asset('storage/audio/' . $this->audio),
            'image' => asset('storage/images/' . $this->image),
        ];
    }
}
