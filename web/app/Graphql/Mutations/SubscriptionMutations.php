<?php

namespace App\Graphql\Mutations;

class SubscriptionMutations
{
    public const APP_SUBSCRIPTION_CREATE = <<<'QUERY'
    mutation appSubscribe(
            $name: String!
            $returnUrl: URL!
            $trialDays: Int!
            $test: Boolean!
            $lineItems: [AppSubscriptionLineItemInput!]!
            ) {
            appSubscriptionCreate(
                name: $name
                trialDays: $trialDays
                test: $test
                returnUrl: $returnUrl
                lineItems: $lineItems
            ) {
                userErrors {
                field
                message
                }
                confirmationUrl
                appSubscription {
                id
                }
            }
            }
    QUERY;

    public const APP_SUBSCRIPTION_CANCEL = <<<'QUERY'
    mutation AppSubscriptionCancel($id: ID!) {
        appSubscriptionCancel(id: $id) {
            userErrors {
                field
                message
            }
            appSubscription {
                id
                status
            }
        }
    }
    QUERY;
}
