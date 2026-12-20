<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdateLivreRequest extends FormRequest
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
        $presence = $this->isMethod('patch') ? 'sometimes' : 'required';

        return [
            'titre' => [$presence, 'string', 'max:255'],
            'auteur' => [$presence, 'string', 'max:150'],
            'prix' => [$presence, 'numeric', 'min:0'],
            'quantite' => [$presence, 'integer', 'min:0'],
        ];
    }
}
