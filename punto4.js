use("ISIS2304F10202620");
db.customers.aggregate([
  {
    $lookup: {
      from: "accounts",
      let: {cuentas: "$accounts"},
      pipeline: [
        {
          
            $match: {
              $expr: {$in: ["$account_id", "$$cuentas"]}
            }
          
        },
        {
          $match: {
            $expr: {$in: ["Derivatives", "$products"]}
          }
        },
        {
          $match: {
            $expr: {$gt: ["$limit", 5000]}
          }
        }
        
      ],
      as: "cuentas"
    }
  },
  {
    $match: {
      cuentas: {$not: {$eq: []}}
    }
  },
  {
    $project: {
      _id: 0,
      username: 1
    }
  }
])
