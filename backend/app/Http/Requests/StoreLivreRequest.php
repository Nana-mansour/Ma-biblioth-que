<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class StoreLivreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'titre' => ['required', 'string', 'max:255'],     // Obligatoire, texte, max 255
            'auteur' => ['required', 'string', 'max:150'],    // Obligatoire, texte, max 150
            'prix' => ['required', 'numeric', 'min:0'],       // Obligatoire, nombre >= 0
            'quantite' => ['required', 'integer', 'min:0'],   // Obligatoire, entier >= 0
        ];
    }
}
