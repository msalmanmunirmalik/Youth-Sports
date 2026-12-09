<?php

namespace App\Controllers\Api;

class MarketplaceController extends BaseApiController
{
    public function index()
    {
        $db = \Config\Database::connect();
        $builder = $db->table('marketplace_listings')
            ->select('marketplace_listings.*, users.name as seller_name, sports.name as sport_name')
            ->join('users', 'users.id = marketplace_listings.seller_id')
            ->join('sports', 'sports.id = marketplace_listings.sport_id', 'left')
            ->where('marketplace_listings.is_active', true);

        $category = $this->request->getGet('category'); // products, services, opportunities
        if (!empty($category)) {
            $builder->where('marketplace_listings.category', $category);
        }

        $city = $this->request->getGet('city');
        if (!empty($city)) {
            $builder->where('marketplace_listings.city', $city);
        }

        $items = $builder->orderBy('marketplace_listings.created_at', 'DESC')->get()->getResult();
        return $this->respondSuccess($items);
    }

    public function submitInquiry($id = null)
    {
        $db = \Config\Database::connect();
        $db->table('marketplace_listings')->where('id', $id)->increment('inquiries_count');
        return $this->respondSuccess(null, 'Inquiry registered. Seller contact info provided.');
    }
}
