use("ISIS2304F10202620");
db.accounts.aggregate([
  {
    $match: {
      products: { $all: ["Brokerage"] }
    }
  },
  {
    $lookup: {
      from: "transactions",
      let: { cuenta: "$account_id", limite: "$limit" },
      pipeline: [
        {
          $match: {
            $expr: { $eq: ["$$cuenta", "$account_id"] }
          },
        },
        {
          $unwind: "$transactions",
        },
        {
          $group: {
            _id: { account_id: "$account_id", bucket_start_date: "$bucket_start_date", bucket_end_date: "$bucket_end_date" },
            avg_precio: { $avg: { $toDouble: "$transactions.price" } }
          }
        },
        {
          $match: {
            $expr: { $gt: ["$avg_precio", "$$limite"] }
          }
        }
      ],
      as: "buckets_que_cumplen"
    }
  },
  {
    $match: { buckets_que_cumplen: { $not: { $eq: [] } } }
  }



])
