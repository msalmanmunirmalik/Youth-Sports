<?php

namespace App\Controllers\Api;

use CodeIgniter\RESTful\ResourceController;
use CodeIgniter\HTTP\ResponseInterface;

class BaseApiController extends ResourceController
{
    protected $format = 'json';

    /**
     * Standard success JSON response
     */
    protected function respondSuccess($data = null, string $message = 'Success', int $statusCode = 200): ResponseInterface
    {
        return $this->response->setStatusCode($statusCode)->setJSON([
            'success' => true,
            'message' => $message,
            'data'    => $data,
            'timestamp' => date('c')
        ]);
    }

    /**
     * Standard paginated response
     */
    protected function respondPaginated(array $items, int $total, int $page, int $perPage, string $message = 'Success'): ResponseInterface
    {
        return $this->response->setStatusCode(200)->setJSON([
            'success' => true,
            'message' => $message,
            'data'    => [
                'items'       => $items,
                'pagination'  => [
                    'total'        => $total,
                    'current_page' => $page,
                    'per_page'     => $perPage,
                    'total_pages'  => ceil($total / max(1, $perPage))
                ]
            ],
            'timestamp' => date('c')
        ]);
    }

    /**
     * Standard error JSON response
     */
    protected function respondError(string $message = 'An error occurred', int $statusCode = 400, $errors = null): ResponseInterface
    {
        return $this->response->setStatusCode($statusCode)->setJSON([
            'success' => false,
            'message' => $message,
            'errors'  => $errors,
            'data'    => null,
            'timestamp' => date('c')
        ]);
    }

    /**
     * OPTIONS preflight handler
     */
    public function optionsHandler()
    {
        return $this->response->setStatusCode(200);
    }
}
