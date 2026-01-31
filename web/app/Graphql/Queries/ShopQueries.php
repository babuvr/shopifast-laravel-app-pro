<?php

namespace App\GraphQL\Queries;

class ShopQueries
{
    public const FETCH_SHOP_DETAILS = <<<'GRAPHQL'
    query {
        shop {
            name
            email
            myshopifyDomain
            primaryDomain {
                host
                url
            }
            createdAt
            updatedAt
            ianaTimezone
            currencyFormats {
                moneyWithCurrencyFormat
            }
            plan {
                displayName
            }
        }
    }
    GRAPHQL;
}
