db.customers.aggregate(
  [
    {
      $lookup: {
        from: "accounts",
        localField: "accounts",
        foreignField: "account_id",
        as: "accountsi"
      }
    },
      {
        $lookup: {
          from: "transactions",
          localField: "accounts",
          foreignField: "account_id",
          as: "transactions"
        }
    
      },
    {
      $unwind: "$transactions"
    },
    {
      $project: {
        username: 1,
        transacciones: "$transactions.transactions"
      }
    },
    {
      $unwind: "$transacciones"
    },
    {
      $group: {
        _id: "$username",
        suma_transacciones: {$sum: 1}
      }
    },
    {
      $sort: {
        suma_transacciones: 1
      }
    },
    {
      $match: {
        suma_transacciones: {$gt: 5}
      }
    }
    
    
  ]
)
