<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use Firebase\JWT\JWT;
use Firebase\JWT\Key;
use Exception;

class JWTAuthFilter implements FilterInterface
{
    /**
     * Inspect authorization header, decode JWT, and bind user claims to request
     */
    public function before(RequestInterface $request, $arguments = null)
    {
        $authHeader = $request->getHeaderLine('Authorization');

        if (empty($authHeader) || !preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
            $response = service('response');
            return $response->setStatusCode(401)->setJSON([
                'success' => false,
                'message' => 'Unauthorized: Missing or invalid Bearer token',
                'data' => null
            ]);
        }

        $token = $matches[1];
        $secret = env('jwt.secret', 'khelhub_super_secure_jwt_token_secret_pakistan_sports_2026_xyz');

        try {
            $decoded = JWT::decode($token, new Key($secret, 'HS256'));
            // Bind user info onto request
            $request->authUser = $decoded;
            
            // Check admin role if 'admin' argument is passed
            if (!empty($arguments) && in_array('admin', $arguments, true)) {
                if (empty($decoded->roles) || !in_array('admin', (array)$decoded->roles, true)) {
                    $response = service('response');
                    return $response->setStatusCode(403)->setJSON([
                        'success' => false,
                        'message' => 'Forbidden: System Administrator privilege required',
                        'data' => null
                    ]);
                }
            }
        } catch (Exception $e) {
            $response = service('response');
            return $response->setStatusCode(401)->setJSON([
                'success' => false,
                'message' => 'Unauthorized: ' . $e->getMessage(),
                'data' => null
            ]);
        }

        return $request;
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        // No-op
    }
}
