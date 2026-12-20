<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Http\Requests\StoreLivreRequest;
use App\Http\Requests\UpdateLivreRequest;
use App\Http\Resources\LivreResource;
use App\Models\Livre;
use Illuminate\Http\JsonResponse;

class LivreController extends Controller
{

    public function index(): JsonResponse
    {
        $livres = Livre::orderBy('id')->get();

        return response()->json([
            'data' => LivreResource::collection($livres),
        ], 200);
    }

    // GET /api/livres/{id} -> détail d'un livre ou 404 s'il n'existe pas
    public function show(int $id): JsonResponse
    {
        $livre = Livre::find($id);

        if (! $livre) {
            return response()->json(['message' => 'Livre introuvable.'], 404);
        }

        return response()->json([
            'data' => new LivreResource($livre),
        ], 200);
    }

    
    public function store(StoreLivreRequest $request): JsonResponse
    {
        $livre = Livre::create($request->validated());

        return response()->json([
            'message' => 'Livre ajouté avec succès.',
            'data' => new LivreResource($livre),
        ], 201);
    }


    public function update(UpdateLivreRequest $request, int $id): JsonResponse
    {
        $livre = Livre::find($id);

        if (! $livre) {
            return response()->json(['message' => 'Livre introuvable.'], 404);
        }

        $data = $request->validated();

        
        if ($request->isMethod('put')) {
            foreach (['titre', 'auteur', 'prix', 'quantite'] as $champ) {
                if (! array_key_exists($champ, $data)) {
                    return response()->json([
                        'message' => "Le champ {$champ} est obligatoire pour une modification complète.",
                    ], 422);
                }
            }
        }

        $livre->update($data);

        return response()->json([
            'message' => 'Livre mis à jour avec succès.',
            'data' => new LivreResource($livre->fresh()), 
        ], 200);
    }

    
    public function destroy(int $id): JsonResponse
    {
        $livre = Livre::find($id);

        if (! $livre) {
            return response()->json(['message' => 'Livre introuvable.'], 404);
        }

        $livre->delete();

        return response()->json([
            'message' => 'Livre supprimé avec succès.',
        ], 200);
    }
}
