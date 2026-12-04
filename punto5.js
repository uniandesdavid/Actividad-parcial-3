use("ISIS2304F10202620");
db.transactions.aggregate([
  {
    $unwind: "$transactions"
  },
  {
    $match: { "transactions.transaction_code": { $eq: "buy" } }
  },
  {
    $group: {
      _id: "$account_id",
      avg_cuenta_buy: { $avg: { $toDouble: "$transactions.total" } }
    }
  },
  {
    $lookup: {
      from: "transactions",
      let: {buy: "$avg_cuenta_buy"},
      pipeline: [
        {
          $unwind: "$transactions"
        },
        {
          $group: {
            _id: null,
            avg: { $avg: { $toDouble: "$transactions.total" } }
          }
        }
      ],
      as: "promedio_global"
    }
  },
  {
    $unwind: '$promedio_global'
  },
  {
    $match: {$expr: {$gt: ["$avg_cuenta_buy", "$promedio_global.avg"]}}
  },
  {
    $project: {
      _id: 0,
      cuenta: "$_id",
      avg_cuenta_buy: 1,
      avg_global: "$promedio_global.avg"
    }
  }
])
