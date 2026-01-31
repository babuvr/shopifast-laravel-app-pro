<?php

namespace App\Http\Middleware;

use Closure;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Strobotti\JWK\KeyConverter;
use Strobotti\JWK\KeySetFactory;
use Symfony\Component\HttpFoundation\Response;

class ClerkAuthMiddleware
{
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        if (! $token) {
            return response()->json(['error' => 'Unauthorized - No token provided'], 401);
        }

        try {
            // Fetch the JWKS from Clerk
            $response = Http::withHeaders([
                'Authorization' => 'Bearer '.config('services.clerk.secret_key'),
            ])->get('https://api.clerk.com/v1/jwks');

            if (! $response->successful()) {
                return response()->json(['error' => 'Unauthorized - Unable to retrieve JWKS'], 401);
            }

            // Initialize the KeySetFactory to create a set of keys
            $keySetFactory = new KeySetFactory;
            $keyset = $keySetFactory->createFromJSON($response->body());

            // Get the first key from the set (assuming we only need one for now)
            $firstKey = data_get($keyset->getKeys(), '0');

            if (! $firstKey) {
                return response()->json(['error' => 'Unauthorized - No keys available in JWKS'], 401);
            }

            // Convert the key to PEM format
            $pem = (new KeyConverter)->keyToPem($firstKey);

            // Create the public key from PEM and specify the algorithm
            $key = new Key($pem, 'RS256');

            // Decode the JWT with the public key
            $decoded = JWT::decode($token, $key);

            Log::info('user: ', [$decoded]);
            // Add the verified user data to the request
            $request->merge(['clerk_user' => (array) $decoded]);

            return $next($request);
        } catch (\Exception $e) {
            Log::error('Clerk authentication error: '.$e->getMessage());

            return response()->json(['error' => 'Authentication failed'], 401);
        }
    }
}
