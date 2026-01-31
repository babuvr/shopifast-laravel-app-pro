<?php

namespace App\GraphQL\Queries;

class SubscriptionQueries
{
    public const FETCH_ACTIVE_SUBSCRIPTION = <<<'GRAPHQL'
    query {
        appInstallation {
            activeSubscriptions {
              id
              name
              status
              createdAt
              currentPeriodEnd
              trialDays
              test
              lineItems {
                plan {
                  pricingDetails {
                    ... on AppRecurringPricing {
                      __typename
                      interval
                      price {
                        amount
                        currencyCode
                      }
                      discount {
                        priceAfterDiscount {
                          amount
                          currencyCode
                        }
                        value {
                          ... on AppSubscriptionDiscountAmount {
                            amount {
                              amount
                              currencyCode
                            }
                          }
                          ... on AppSubscriptionDiscountPercentage {
                            percentage
                          }
                        }
                        durationLimitInIntervals
                      }
                    }
                  }
                }
              }
            }
        }
    }
    GRAPHQL;

    public const RECURRING_PURCHASES_QUERY = <<<'QUERY'
    query appSubscription {
        currentAppInstallation {
            activeSubscriptions {
                name, test
            }
        }
    }
    QUERY;

    public const ONE_TIME_PURCHASES_QUERY = <<<'QUERY'
    query appPurchases($endCursor: String) {
        currentAppInstallation {
            oneTimePurchases(first: 250, sortKey: CREATED_AT, after: $endCursor) {
                edges {
                    node {
                        name, test, status
                    }
                }
                pageInfo {
                    hasNextPage, endCursor
                }
            }
        }
    }
    QUERY;
}
