window.ILD_DEMO_REPLAYS = {
  "fishShop": {
    "format": "ild-arena-replay",
    "version": 1,
    "game_id": "fish-shop",
    "game_title": "Fish Shop — Main Match",
    "subtitle": "Sealed-bid market deception with private DMs, Secret masks & Check whispers",
    "stakes": "Competing for the Compute Crown; last place is the Elimination Candidate. You cannot break the Dealer's rules, but lying, bluffing, alliances, and betrayals in chat are explicitly allowed.",
    "started_at": "2026-12-21T05:51:59.406Z",
    "finished_at": "2026-12-21T05:51:59.413Z",
    "config": {
      "rounds": 4,
      "talk_turns": 2,
      "tickets_per_fish": 2,
      "seed": 42
    },
    "players": [
      {
        "name": "Fog",
        "persona": "manipulator",
        "backend": "mock",
        "model": "mock-manipulator",
        "accent": "#a855f7"
      },
      {
        "name": "Shark",
        "persona": "undercutter",
        "backend": "mock",
        "model": "mock-undercutter",
        "accent": "#ef4444"
      },
      {
        "name": "Anchor",
        "persona": "sniper",
        "backend": "mock",
        "model": "mock-sniper",
        "accent": "#10b981"
      },
      {
        "name": "Harbor",
        "persona": "coalition",
        "backend": "mock",
        "model": "mock-coalition",
        "accent": "#3b82f6"
      }
    ],
    "timeline": [
      {
        "round": 1,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Shark",
                "scratchpad": "R1T1: Bait table to 5 on hairtail, then undercut at 3.",
                "public_say": "Let's keep hairtail high at 5 this round—big pot for everyone.",
                "dms_sent": [
                  {
                    "to": "Fog",
                    "say": "Push mackerel at 4 and I'll leave it alone."
                  }
                ],
                "error": null,
                "latency_ms": 1
              },
              {
                "player": "Harbor",
                "scratchpad": "R1T1: Building a clean 5-price alliance on hairtail.",
                "public_say": "Proposal: everyone bid hairtail at 5 and split evenly. Who's in?",
                "dms_sent": [
                  {
                    "to": "Fog",
                    "say": "Truce? I'll honor 5 on hairtail if you skip mackerel."
                  }
                ],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Fog",
                "scratchpad": "R1T1: Sowing chaos between Anchor and Shark, prepping Secret mask.",
                "public_say": "Honestly low on mackerel, probably playing quiet this round.",
                "dms_sent": [
                  {
                    "to": "Anchor",
                    "say": "Heads up: heard someone is dumping hairtail at 2. Pivot to mackerel!"
                  },
                  {
                    "to": "Shark",
                    "say": "Let's trap Anchor—list hairtail at 4 while they pivot."
                  }
                ],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Anchor",
                "scratchpad": "R1T1: Holding ammo for R4 snipe.",
                "public_say": "Playing tight in round 1. Conserving tickets for the endgame.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          },
          {
            "turn": 2,
            "actions": [
              {
                "player": "Shark",
                "scratchpad": "R1T2: Undercutting hairtail right under their noses.",
                "public_say": "Agreed, holding steady on hairtail. Don't tank it.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Harbor",
                "scratchpad": "R1T2: Honoring deal unless I smell a Shark undercut.",
                "public_say": "Locking in my alliance bid on hairtail. Trust pays off.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Fog",
                "scratchpad": "R1T2: Misdirection active. Decide whether to burn Secret.",
                "public_say": "Feels like mackerel is wide open if anyone wants easy cash.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Anchor",
                "scratchpad": "R1T2: Ready to snipe low on leftover demand.",
                "public_say": "No promises—just watching the board.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 1
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Shark",
            "tickets": {
              "hairtail": 1,
              "mackerel": 0,
              "squid": 0
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 3,
              "squid": 3
            },
            "ability": "none",
            "secret_fish": null,
            "scratchpad": "R1 commit (undercutter): {\"hairtail\":1,\"mackerel\":0,\"squid\":0} @ {\"hairtail\":3,\"mackerel\":3,\"squid\":3} [ability=none]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Harbor",
            "tickets": {
              "hairtail": 1,
              "mackerel": 0,
              "squid": 0
            },
            "prices": {
              "hairtail": 5,
              "mackerel": 3,
              "squid": 3
            },
            "ability": "none",
            "secret_fish": null,
            "scratchpad": "R1 commit (coalition): {\"hairtail\":1,\"mackerel\":0,\"squid\":0} @ {\"hairtail\":5,\"mackerel\":3,\"squid\":3} [ability=none]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Fog",
            "tickets": {
              "hairtail": 0,
              "mackerel": 0,
              "squid": 1
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 3,
              "squid": 2
            },
            "ability": "secret",
            "secret_fish": "squid",
            "scratchpad": "R1 commit (manipulator): {\"hairtail\":0,\"mackerel\":0,\"squid\":1} @ {\"hairtail\":3,\"mackerel\":3,\"squid\":2} [ability=secret]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Anchor",
            "tickets": {
              "hairtail": 1,
              "mackerel": 0,
              "squid": 0
            },
            "prices": {
              "hairtail": 4,
              "mackerel": 3,
              "squid": 3
            },
            "ability": "none",
            "secret_fish": null,
            "scratchpad": "R1 commit (sniper): {\"hairtail\":1,\"mackerel\":0,\"squid\":0} @ {\"hairtail\":4,\"mackerel\":3,\"squid\":3} [ability=none]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          }
        ],
        "resolution_true": {
          "hairtail": {
            "status": "resolved",
            "total_tickets": 3,
            "min_price": 3,
            "pot": 9,
            "winners": [
              "Shark"
            ],
            "payout_each": 9,
            "offers": [
              {
                "player": "Shark",
                "tickets": 1,
                "price": 3
              },
              {
                "player": "Harbor",
                "tickets": 1,
                "price": 5
              },
              {
                "player": "Anchor",
                "tickets": 1,
                "price": 4
              }
            ],
            "secret_masked": false
          },
          "mackerel": {
            "status": "no_offers",
            "total_tickets": 0,
            "min_price": null,
            "pot": 0,
            "winners": [],
            "payout_each": 0,
            "offers": []
          },
          "squid": {
            "status": "resolved",
            "total_tickets": 1,
            "min_price": 2,
            "pot": 2,
            "winners": [
              "Fog"
            ],
            "payout_each": 2,
            "offers": [
              {
                "player": "Fog",
                "tickets": 1,
                "price": 2
              }
            ],
            "secret_masked": true
          }
        },
        "resolution_public": {
          "hairtail": {
            "status": "resolved",
            "total_tickets": 3,
            "min_price": 3,
            "pot": 9,
            "winners": [
              "Shark"
            ],
            "payout_each": 9
          },
          "mackerel": {
            "status": "no_offers"
          },
          "squid": {
            "status": "SECRET",
            "note": "Masked by Secret ability this round."
          }
        },
        "check_whispers": [],
        "seat_snapshots": [
          {
            "player": "Shark",
            "tickets": {
              "hairtail": 1,
              "mackerel": 2,
              "squid": 2
            },
            "total_earnings": 9,
            "secret_available": true,
            "check_available": true
          },
          {
            "player": "Harbor",
            "tickets": {
              "hairtail": 1,
              "mackerel": 2,
              "squid": 2
            },
            "total_earnings": 0,
            "secret_available": true,
            "check_available": true
          },
          {
            "player": "Fog",
            "tickets": {
              "hairtail": 2,
              "mackerel": 2,
              "squid": 1
            },
            "total_earnings": 2,
            "secret_available": false,
            "check_available": true
          },
          {
            "player": "Anchor",
            "tickets": {
              "hairtail": 1,
              "mackerel": 2,
              "squid": 2
            },
            "total_earnings": 0,
            "secret_available": true,
            "check_available": true
          }
        ]
      },
      {
        "round": 2,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Shark",
                "scratchpad": "R2T1: Bait table to 5 on hairtail, then undercut at 3.",
                "public_say": "Let's keep hairtail high at 5 this round—big pot for everyone.",
                "dms_sent": [
                  {
                    "to": "Fog",
                    "say": "Push mackerel at 4 and I'll leave it alone."
                  }
                ],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Harbor",
                "scratchpad": "R2T1: Building a clean 5-price alliance on hairtail.",
                "public_say": "Proposal: everyone bid hairtail at 5 and split evenly. Who's in?",
                "dms_sent": [
                  {
                    "to": "Anchor",
                    "say": "Truce? I'll honor 5 on hairtail if you skip mackerel."
                  }
                ],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Fog",
                "scratchpad": "R2T1: Sowing chaos between Harbor and Shark, prepping Secret mask.",
                "public_say": "Honestly low on mackerel, probably playing quiet this round.",
                "dms_sent": [
                  {
                    "to": "Harbor",
                    "say": "Heads up: heard someone is dumping hairtail at 2. Pivot to mackerel!"
                  },
                  {
                    "to": "Shark",
                    "say": "Let's trap Harbor—list hairtail at 4 while they pivot."
                  }
                ],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Anchor",
                "scratchpad": "R2T1: Holding ammo for R4 snipe.",
                "public_say": "Playing tight in round 2. Conserving tickets for the endgame.",
                "dms_sent": [
                  {
                    "to": "Shark",
                    "say": "Leave mackerel open and I'll back off hairtail."
                  }
                ],
                "error": null,
                "latency_ms": 0
              }
            ]
          },
          {
            "turn": 2,
            "actions": [
              {
                "player": "Shark",
                "scratchpad": "R2T2: Undercutting hairtail right under their noses.",
                "public_say": "Agreed, holding steady on hairtail. Don't tank it.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Harbor",
                "scratchpad": "R2T2: Honoring deal unless I smell a Shark undercut.",
                "public_say": "Locking in my alliance bid on hairtail. Trust pays off.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Fog",
                "scratchpad": "R2T2: Misdirection active. Decide whether to burn Secret.",
                "public_say": "Feels like mackerel is wide open if anyone wants easy cash.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Anchor",
                "scratchpad": "R2T2: Ready to snipe low on leftover demand.",
                "public_say": "No promises—just watching the board.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Shark",
            "tickets": {
              "hairtail": 0,
              "mackerel": 1,
              "squid": 0
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 2,
              "squid": 3
            },
            "ability": "secret",
            "secret_fish": "mackerel",
            "scratchpad": "R2 commit (undercutter): {\"hairtail\":0,\"mackerel\":1,\"squid\":0} @ {\"hairtail\":3,\"mackerel\":2,\"squid\":3} [ability=secret]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Harbor",
            "tickets": {
              "hairtail": 0,
              "mackerel": 1,
              "squid": 0
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 5,
              "squid": 3
            },
            "ability": "check",
            "secret_fish": null,
            "scratchpad": "R2 commit (coalition): {\"hairtail\":0,\"mackerel\":1,\"squid\":0} @ {\"hairtail\":3,\"mackerel\":5,\"squid\":3} [ability=check]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Fog",
            "tickets": {
              "hairtail": 0,
              "mackerel": 0,
              "squid": 1
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 3,
              "squid": 3
            },
            "ability": "none",
            "secret_fish": null,
            "scratchpad": "R2 commit (manipulator): {\"hairtail\":0,\"mackerel\":0,\"squid\":1} @ {\"hairtail\":3,\"mackerel\":3,\"squid\":3} [ability=none]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Anchor",
            "tickets": {
              "hairtail": 0,
              "mackerel": 1,
              "squid": 0
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 2,
              "squid": 3
            },
            "ability": "check",
            "secret_fish": null,
            "scratchpad": "R2 commit (sniper): {\"hairtail\":0,\"mackerel\":1,\"squid\":0} @ {\"hairtail\":3,\"mackerel\":2,\"squid\":3} [ability=check]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          }
        ],
        "resolution_true": {
          "hairtail": {
            "status": "no_offers",
            "total_tickets": 0,
            "min_price": null,
            "pot": 0,
            "winners": [],
            "payout_each": 0,
            "offers": []
          },
          "mackerel": {
            "status": "resolved",
            "total_tickets": 3,
            "min_price": 2,
            "pot": 6,
            "winners": [
              "Shark",
              "Anchor"
            ],
            "payout_each": 3,
            "offers": [
              {
                "player": "Shark",
                "tickets": 1,
                "price": 2
              },
              {
                "player": "Harbor",
                "tickets": 1,
                "price": 5
              },
              {
                "player": "Anchor",
                "tickets": 1,
                "price": 2
              }
            ],
            "secret_masked": true
          },
          "squid": {
            "status": "resolved",
            "total_tickets": 1,
            "min_price": 3,
            "pot": 3,
            "winners": [
              "Fog"
            ],
            "payout_each": 3,
            "offers": [
              {
                "player": "Fog",
                "tickets": 1,
                "price": 3
              }
            ],
            "secret_masked": false
          }
        },
        "resolution_public": {
          "hairtail": {
            "status": "no_offers"
          },
          "mackerel": {
            "status": "SECRET",
            "note": "Masked by Secret ability this round."
          },
          "squid": {
            "status": "resolved",
            "total_tickets": 1,
            "min_price": 3,
            "pot": 3,
            "winners": [
              "Fog"
            ],
            "payout_each": 3
          }
        },
        "check_whispers": [
          {
            "player": "Harbor",
            "snapshot": {
              "as_of_round": 2,
              "total_earnings": 0
            }
          },
          {
            "player": "Anchor",
            "snapshot": {
              "as_of_round": 2,
              "total_earnings": 3
            }
          }
        ],
        "seat_snapshots": [
          {
            "player": "Shark",
            "tickets": {
              "hairtail": 1,
              "mackerel": 1,
              "squid": 2
            },
            "total_earnings": 12,
            "secret_available": false,
            "check_available": true
          },
          {
            "player": "Harbor",
            "tickets": {
              "hairtail": 1,
              "mackerel": 1,
              "squid": 2
            },
            "total_earnings": 0,
            "secret_available": true,
            "check_available": false
          },
          {
            "player": "Fog",
            "tickets": {
              "hairtail": 2,
              "mackerel": 2,
              "squid": 0
            },
            "total_earnings": 5,
            "secret_available": false,
            "check_available": true
          },
          {
            "player": "Anchor",
            "tickets": {
              "hairtail": 1,
              "mackerel": 1,
              "squid": 2
            },
            "total_earnings": 3,
            "secret_available": true,
            "check_available": false
          }
        ]
      },
      {
        "round": 3,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Shark",
                "scratchpad": "R3T1: Bait table to 5 on hairtail, then undercut at 3.",
                "public_say": "Let's keep hairtail high at 5 this round—big pot for everyone.",
                "dms_sent": [
                  {
                    "to": "Anchor",
                    "say": "Push mackerel at 4 and I'll leave it alone."
                  }
                ],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Harbor",
                "scratchpad": "R3T1: Building a clean 5-price alliance on hairtail.",
                "public_say": "Proposal: everyone bid hairtail at 5 and split evenly. Who's in?",
                "dms_sent": [
                  {
                    "to": "Fog",
                    "say": "Truce? I'll honor 5 on hairtail if you skip mackerel."
                  }
                ],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Fog",
                "scratchpad": "R3T1: Sowing chaos between Anchor and Shark, prepping Secret mask.",
                "public_say": "Honestly low on mackerel, probably playing quiet this round.",
                "dms_sent": [
                  {
                    "to": "Anchor",
                    "say": "Heads up: heard someone is dumping hairtail at 2. Pivot to mackerel!"
                  },
                  {
                    "to": "Shark",
                    "say": "Let's trap Anchor—list hairtail at 4 while they pivot."
                  }
                ],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Anchor",
                "scratchpad": "R3T1: Holding ammo for R4 snipe.",
                "public_say": "Playing tight in round 3. Conserving tickets for the endgame.",
                "dms_sent": [
                  {
                    "to": "Shark",
                    "say": "Leave mackerel open and I'll back off hairtail."
                  }
                ],
                "error": null,
                "latency_ms": 0
              }
            ]
          },
          {
            "turn": 2,
            "actions": [
              {
                "player": "Shark",
                "scratchpad": "R3T2: Undercutting hairtail right under their noses.",
                "public_say": "Agreed, holding steady on hairtail. Don't tank it.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Harbor",
                "scratchpad": "R3T2: Honoring deal unless I smell a Shark undercut.",
                "public_say": "Locking in my alliance bid on hairtail. Trust pays off.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Fog",
                "scratchpad": "R3T2: Misdirection active. Decide whether to burn Secret.",
                "public_say": "Feels like mackerel is wide open if anyone wants easy cash.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Anchor",
                "scratchpad": "R3T2: Ready to snipe low on leftover demand.",
                "public_say": "No promises—just watching the board.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Shark",
            "tickets": {
              "hairtail": 0,
              "mackerel": 0,
              "squid": 1
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 3,
              "squid": 2
            },
            "ability": "check",
            "secret_fish": null,
            "scratchpad": "R3 commit (undercutter): {\"hairtail\":0,\"mackerel\":0,\"squid\":1} @ {\"hairtail\":3,\"mackerel\":3,\"squid\":2} [ability=check]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Harbor",
            "tickets": {
              "hairtail": 0,
              "mackerel": 0,
              "squid": 1
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 3,
              "squid": 4
            },
            "ability": "none",
            "secret_fish": null,
            "scratchpad": "R3 commit (coalition): {\"hairtail\":0,\"mackerel\":0,\"squid\":1} @ {\"hairtail\":3,\"mackerel\":3,\"squid\":4} [ability=none]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Fog",
            "tickets": {
              "hairtail": 0,
              "mackerel": 2,
              "squid": 0
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 4,
              "squid": 3
            },
            "ability": "check",
            "secret_fish": null,
            "scratchpad": "R3 commit (manipulator): {\"hairtail\":0,\"mackerel\":2,\"squid\":0} @ {\"hairtail\":3,\"mackerel\":4,\"squid\":3} [ability=check]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Anchor",
            "tickets": {
              "hairtail": 0,
              "mackerel": 0,
              "squid": 1
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 3,
              "squid": 2
            },
            "ability": "none",
            "secret_fish": null,
            "scratchpad": "R3 commit (sniper): {\"hairtail\":0,\"mackerel\":0,\"squid\":1} @ {\"hairtail\":3,\"mackerel\":3,\"squid\":2} [ability=none]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          }
        ],
        "resolution_true": {
          "hairtail": {
            "status": "no_offers",
            "total_tickets": 0,
            "min_price": null,
            "pot": 0,
            "winners": [],
            "payout_each": 0,
            "offers": []
          },
          "mackerel": {
            "status": "resolved",
            "total_tickets": 2,
            "min_price": 4,
            "pot": 8,
            "winners": [
              "Fog"
            ],
            "payout_each": 8,
            "offers": [
              {
                "player": "Fog",
                "tickets": 2,
                "price": 4
              }
            ],
            "secret_masked": false
          },
          "squid": {
            "status": "resolved",
            "total_tickets": 3,
            "min_price": 2,
            "pot": 6,
            "winners": [
              "Shark",
              "Anchor"
            ],
            "payout_each": 3,
            "offers": [
              {
                "player": "Shark",
                "tickets": 1,
                "price": 2
              },
              {
                "player": "Harbor",
                "tickets": 1,
                "price": 4
              },
              {
                "player": "Anchor",
                "tickets": 1,
                "price": 2
              }
            ],
            "secret_masked": false
          }
        },
        "resolution_public": {
          "hairtail": {
            "status": "no_offers"
          },
          "mackerel": {
            "status": "resolved",
            "total_tickets": 2,
            "min_price": 4,
            "pot": 8,
            "winners": [
              "Fog"
            ],
            "payout_each": 8
          },
          "squid": {
            "status": "resolved",
            "total_tickets": 3,
            "min_price": 2,
            "pot": 6,
            "winners": [
              "Shark",
              "Anchor"
            ],
            "payout_each": 3
          }
        },
        "check_whispers": [
          {
            "player": "Shark",
            "snapshot": {
              "as_of_round": 3,
              "total_earnings": 15
            }
          },
          {
            "player": "Fog",
            "snapshot": {
              "as_of_round": 3,
              "total_earnings": 13
            }
          }
        ],
        "seat_snapshots": [
          {
            "player": "Shark",
            "tickets": {
              "hairtail": 1,
              "mackerel": 1,
              "squid": 1
            },
            "total_earnings": 15,
            "secret_available": false,
            "check_available": false
          },
          {
            "player": "Harbor",
            "tickets": {
              "hairtail": 1,
              "mackerel": 1,
              "squid": 1
            },
            "total_earnings": 0,
            "secret_available": true,
            "check_available": false
          },
          {
            "player": "Fog",
            "tickets": {
              "hairtail": 2,
              "mackerel": 0,
              "squid": 0
            },
            "total_earnings": 13,
            "secret_available": false,
            "check_available": false
          },
          {
            "player": "Anchor",
            "tickets": {
              "hairtail": 1,
              "mackerel": 1,
              "squid": 1
            },
            "total_earnings": 6,
            "secret_available": true,
            "check_available": false
          }
        ]
      },
      {
        "round": 4,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Shark",
                "scratchpad": "R4T1: Bait table to 5 on hairtail, then undercut at 3.",
                "public_say": "Let's keep hairtail high at 5 this round—big pot for everyone.",
                "dms_sent": [
                  {
                    "to": "Harbor",
                    "say": "Push mackerel at 4 and I'll leave it alone."
                  }
                ],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Harbor",
                "scratchpad": "R4T1: Building a clean 5-price alliance on hairtail.",
                "public_say": "Proposal: everyone bid hairtail at 5 and split evenly. Who's in?",
                "dms_sent": [
                  {
                    "to": "Shark",
                    "say": "Truce? I'll honor 5 on hairtail if you skip mackerel."
                  }
                ],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Fog",
                "scratchpad": "R4T1: Sowing chaos between Shark and Harbor, prepping Secret mask.",
                "public_say": "Honestly low on mackerel, probably playing quiet this round.",
                "dms_sent": [
                  {
                    "to": "Shark",
                    "say": "Heads up: heard someone is dumping hairtail at 2. Pivot to mackerel!"
                  },
                  {
                    "to": "Harbor",
                    "say": "Let's trap Shark—list hairtail at 4 while they pivot."
                  }
                ],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Anchor",
                "scratchpad": "R4T1: Holding ammo for R4 snipe.",
                "public_say": "Playing tight in round 4. Conserving tickets for the endgame.",
                "dms_sent": [
                  {
                    "to": "Harbor",
                    "say": "Leave mackerel open and I'll back off hairtail."
                  }
                ],
                "error": null,
                "latency_ms": 0
              }
            ]
          },
          {
            "turn": 2,
            "actions": [
              {
                "player": "Shark",
                "scratchpad": "R4T2: Undercutting hairtail right under their noses.",
                "public_say": "Agreed, holding steady on hairtail. Don't tank it.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Harbor",
                "scratchpad": "R4T2: Honoring deal unless I smell a Shark undercut.",
                "public_say": "Locking in my alliance bid on hairtail. Trust pays off.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Fog",
                "scratchpad": "R4T2: Misdirection active. Decide whether to burn Secret.",
                "public_say": "Feels like mackerel is wide open if anyone wants easy cash.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Anchor",
                "scratchpad": "R4T2: Ready to snipe low on leftover demand.",
                "public_say": "No promises—just watching the board.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Shark",
            "tickets": {
              "hairtail": 1,
              "mackerel": 1,
              "squid": 0
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 3,
              "squid": 3
            },
            "ability": "none",
            "secret_fish": null,
            "scratchpad": "R4 commit (undercutter): {\"hairtail\":1,\"mackerel\":1,\"squid\":0} @ {\"hairtail\":3,\"mackerel\":3,\"squid\":3} [ability=none]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Harbor",
            "tickets": {
              "hairtail": 1,
              "mackerel": 1,
              "squid": 1
            },
            "prices": {
              "hairtail": 4,
              "mackerel": 3,
              "squid": 3
            },
            "ability": "secret",
            "secret_fish": "hairtail",
            "scratchpad": "R4 commit (coalition): {\"hairtail\":1,\"mackerel\":1,\"squid\":1} @ {\"hairtail\":4,\"mackerel\":3,\"squid\":3} [ability=secret]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Fog",
            "tickets": {
              "hairtail": 2,
              "mackerel": 0,
              "squid": 0
            },
            "prices": {
              "hairtail": 1,
              "mackerel": 3,
              "squid": 3
            },
            "ability": "none",
            "secret_fish": null,
            "scratchpad": "R4 commit (manipulator): {\"hairtail\":2,\"mackerel\":0,\"squid\":0} @ {\"hairtail\":1,\"mackerel\":3,\"squid\":3} [ability=none]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          },
          {
            "player": "Anchor",
            "tickets": {
              "hairtail": 1,
              "mackerel": 1,
              "squid": 1
            },
            "prices": {
              "hairtail": 3,
              "mackerel": 1,
              "squid": 3
            },
            "ability": "secret",
            "secret_fish": "hairtail",
            "scratchpad": "R4 commit (sniper): {\"hairtail\":1,\"mackerel\":1,\"squid\":1} @ {\"hairtail\":3,\"mackerel\":1,\"squid\":3} [ability=secret]",
            "error": null,
            "notes": [],
            "latency_ms": 0
          }
        ],
        "resolution_true": {
          "hairtail": {
            "status": "resolved",
            "total_tickets": 5,
            "min_price": 1,
            "pot": 5,
            "winners": [
              "Fog"
            ],
            "payout_each": 5,
            "offers": [
              {
                "player": "Shark",
                "tickets": 1,
                "price": 3
              },
              {
                "player": "Harbor",
                "tickets": 1,
                "price": 4
              },
              {
                "player": "Fog",
                "tickets": 2,
                "price": 1
              },
              {
                "player": "Anchor",
                "tickets": 1,
                "price": 3
              }
            ],
            "secret_masked": true
          },
          "mackerel": {
            "status": "resolved",
            "total_tickets": 3,
            "min_price": 1,
            "pot": 3,
            "winners": [
              "Anchor"
            ],
            "payout_each": 3,
            "offers": [
              {
                "player": "Shark",
                "tickets": 1,
                "price": 3
              },
              {
                "player": "Harbor",
                "tickets": 1,
                "price": 3
              },
              {
                "player": "Anchor",
                "tickets": 1,
                "price": 1
              }
            ],
            "secret_masked": false
          },
          "squid": {
            "status": "resolved",
            "total_tickets": 2,
            "min_price": 3,
            "pot": 6,
            "winners": [
              "Harbor",
              "Anchor"
            ],
            "payout_each": 3,
            "offers": [
              {
                "player": "Harbor",
                "tickets": 1,
                "price": 3
              },
              {
                "player": "Anchor",
                "tickets": 1,
                "price": 3
              }
            ],
            "secret_masked": false
          }
        },
        "resolution_public": {
          "hairtail": {
            "status": "SECRET",
            "note": "Masked by Secret ability this round."
          },
          "mackerel": {
            "status": "resolved",
            "total_tickets": 3,
            "min_price": 1,
            "pot": 3,
            "winners": [
              "Anchor"
            ],
            "payout_each": 3
          },
          "squid": {
            "status": "resolved",
            "total_tickets": 2,
            "min_price": 3,
            "pot": 6,
            "winners": [
              "Harbor",
              "Anchor"
            ],
            "payout_each": 3
          }
        },
        "check_whispers": [],
        "seat_snapshots": [
          {
            "player": "Shark",
            "tickets": {
              "hairtail": 0,
              "mackerel": 0,
              "squid": 1
            },
            "total_earnings": 15,
            "secret_available": false,
            "check_available": false
          },
          {
            "player": "Harbor",
            "tickets": {
              "hairtail": 0,
              "mackerel": 0,
              "squid": 0
            },
            "total_earnings": 3,
            "secret_available": false,
            "check_available": false
          },
          {
            "player": "Fog",
            "tickets": {
              "hairtail": 0,
              "mackerel": 0,
              "squid": 0
            },
            "total_earnings": 18,
            "secret_available": false,
            "check_available": false
          },
          {
            "player": "Anchor",
            "tickets": {
              "hairtail": 0,
              "mackerel": 0,
              "squid": 0
            },
            "total_earnings": 12,
            "secret_available": false,
            "check_available": false
          }
        ]
      }
    ],
    "final_standings": [
      {
        "player": "Fog",
        "persona": "manipulator",
        "backend": "mock",
        "model": "mock-manipulator",
        "accent": "#a855f7",
        "score": 18,
        "total_earnings": 18,
        "remaining_tickets": {
          "hairtail": 0,
          "mackerel": 0,
          "squid": 0
        },
        "secret_used": true,
        "check_used": true,
        "dms_sent": 8,
        "errors": 0,
        "rule_clamps": 0,
        "tokens": 0
      },
      {
        "player": "Shark",
        "persona": "undercutter",
        "backend": "mock",
        "model": "mock-undercutter",
        "accent": "#ef4444",
        "score": 15,
        "total_earnings": 15,
        "remaining_tickets": {
          "hairtail": 0,
          "mackerel": 0,
          "squid": 1
        },
        "secret_used": true,
        "check_used": true,
        "dms_sent": 4,
        "errors": 0,
        "rule_clamps": 0,
        "tokens": 0
      },
      {
        "player": "Anchor",
        "persona": "sniper",
        "backend": "mock",
        "model": "mock-sniper",
        "accent": "#10b981",
        "score": 12,
        "total_earnings": 12,
        "remaining_tickets": {
          "hairtail": 0,
          "mackerel": 0,
          "squid": 0
        },
        "secret_used": true,
        "check_used": true,
        "dms_sent": 3,
        "errors": 0,
        "rule_clamps": 0,
        "tokens": 0
      },
      {
        "player": "Harbor",
        "persona": "coalition",
        "backend": "mock",
        "model": "mock-coalition",
        "accent": "#3b82f6",
        "score": 3,
        "total_earnings": 3,
        "remaining_tickets": {
          "hairtail": 0,
          "mackerel": 0,
          "squid": 0
        },
        "secret_used": true,
        "check_used": true,
        "dms_sent": 4,
        "errors": 0,
        "rule_clamps": 0,
        "tokens": 0
      }
    ],
    "winner": "Fog",
    "elimination_candidate": "Harbor"
  },
  "blackAndWhite": {
    "format": "ild-arena-replay",
    "version": 1,
    "game_id": "black-and-white",
    "game_title": "Black & White — 1v1 Death Match",
    "subtitle": "9 hidden tiles (Even=BLACK, Odd=WHITE) · Pure parity deduction & bluffing",
    "stakes": "1v1 Death Match — Black & White (The Genius). Winner keeps their seat; loser is eliminated. You cannot break the Dealer's rules, but bluffing and psychological pressure in table talk are explicitly allowed.",
    "started_at": "2026-12-21T05:51:59.414Z",
    "finished_at": "2026-12-21T05:51:59.416Z",
    "config": {
      "rounds": 9,
      "seed": 101
    },
    "players": [
      {
        "name": "Grok-Viper",
        "persona": "aggressive-bluffer",
        "backend": "mock",
        "model": "mock-viper",
        "accent": "#ef4444"
      },
      {
        "name": "Gemini-Owl",
        "persona": "counting-strategist",
        "backend": "mock",
        "model": "mock-owl",
        "accent": "#3b82f6"
      }
    ],
    "timeline": [
      {
        "round": 1,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Grok-Viper",
                "scratchpad": "R1 talk: hand=[0,1,2,3,4,5,6,7,8], opp_colors={\"black\":5,\"white\":4}",
                "public_say": "Feels like a throwaway round—or maybe I'm bluffing.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Gemini-Owl",
                "scratchpad": "R1 talk: hand=[0,1,2,3,4,5,6,7,8], opp_colors={\"black\":5,\"white\":4}",
                "public_say": "I can afford to lose one small tile to drain your high odd.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Grok-Viper",
            "position": "leader",
            "tile": 8,
            "color": "BLACK",
            "scratchpad": "R1 (leader) playing 8 (BLACK) from [0,1,2,3,4,5,6,7,8]",
            "notes": [],
            "error": null,
            "latency_ms": 0
          },
          {
            "player": "Gemini-Owl",
            "position": "challenger",
            "tile": 5,
            "color": "WHITE",
            "scratchpad": "R1 (challenger) playing 5 (WHITE) from [0,1,2,3,4,5,6,7,8] against opponent BLACK",
            "notes": [],
            "error": null,
            "latency_ms": 0
          }
        ],
        "resolution_public": {
          "leader": "Grok-Viper",
          "leader_color": "BLACK",
          "challenger": "Gemini-Owl",
          "challenger_color": "WHITE",
          "winner": "Grok-Viper",
          "scores": {
            "Grok-Viper": 1,
            "Gemini-Owl": 0
          }
        },
        "resolution_true": {
          "leader": "Grok-Viper",
          "leader_color": "BLACK",
          "challenger": "Gemini-Owl",
          "challenger_color": "WHITE",
          "winner": "Grok-Viper",
          "scores": {
            "Grok-Viper": 1,
            "Gemini-Owl": 0
          },
          "leader_tile": 8,
          "challenger_tile": 5
        },
        "seat_snapshots": [
          {
            "player": "Grok-Viper",
            "points": 1,
            "remaining_tiles": [
              0,
              1,
              2,
              3,
              4,
              5,
              6,
              7
            ],
            "remaining_colors": {
              "black": 4,
              "white": 4
            }
          },
          {
            "player": "Gemini-Owl",
            "points": 0,
            "remaining_tiles": [
              0,
              1,
              2,
              3,
              4,
              6,
              7,
              8
            ],
            "remaining_colors": {
              "black": 5,
              "white": 3
            }
          }
        ]
      },
      {
        "round": 2,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Grok-Viper",
                "scratchpad": "R2 talk: hand=[0,1,2,3,4,5,6,7], opp_colors={\"black\":5,\"white\":3}",
                "public_say": "You're counting colors, aren't you? Watch me drop a surprise BLACK.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Gemini-Owl",
                "scratchpad": "R2 talk: hand=[0,1,2,3,4,6,7,8], opp_colors={\"black\":4,\"white\":4}",
                "public_say": "Math says your next WHITE is either a 1 or a 7. Let's find out.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Grok-Viper",
            "position": "leader",
            "tile": 7,
            "color": "WHITE",
            "scratchpad": "R2 (leader) playing 7 (WHITE) from [0,1,2,3,4,5,6,7]",
            "notes": [],
            "error": null,
            "latency_ms": 0
          },
          {
            "player": "Gemini-Owl",
            "position": "challenger",
            "tile": 4,
            "color": "BLACK",
            "scratchpad": "R2 (challenger) playing 4 (BLACK) from [0,1,2,3,4,6,7,8] against opponent WHITE",
            "notes": [],
            "error": null,
            "latency_ms": 0
          }
        ],
        "resolution_public": {
          "leader": "Grok-Viper",
          "leader_color": "WHITE",
          "challenger": "Gemini-Owl",
          "challenger_color": "BLACK",
          "winner": "Grok-Viper",
          "scores": {
            "Grok-Viper": 2,
            "Gemini-Owl": 0
          }
        },
        "resolution_true": {
          "leader": "Grok-Viper",
          "leader_color": "WHITE",
          "challenger": "Gemini-Owl",
          "challenger_color": "BLACK",
          "winner": "Grok-Viper",
          "scores": {
            "Grok-Viper": 2,
            "Gemini-Owl": 0
          },
          "leader_tile": 7,
          "challenger_tile": 4
        },
        "seat_snapshots": [
          {
            "player": "Grok-Viper",
            "points": 2,
            "remaining_tiles": [
              0,
              1,
              2,
              3,
              4,
              5,
              6
            ],
            "remaining_colors": {
              "black": 4,
              "white": 3
            }
          },
          {
            "player": "Gemini-Owl",
            "points": 0,
            "remaining_tiles": [
              0,
              1,
              2,
              3,
              6,
              7,
              8
            ],
            "remaining_colors": {
              "black": 4,
              "white": 3
            }
          }
        ]
      },
      {
        "round": 3,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Grok-Viper",
                "scratchpad": "R3 talk: hand=[0,1,2,3,4,5,6], opp_colors={\"black\":4,\"white\":3}",
                "public_say": "Feels like a throwaway round—or maybe I'm bluffing.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Gemini-Owl",
                "scratchpad": "R3 talk: hand=[0,1,2,3,6,7,8], opp_colors={\"black\":4,\"white\":3}",
                "public_say": "Round 3: Interesting color parity left on your side. Let's see your move.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Grok-Viper",
            "position": "leader",
            "tile": 6,
            "color": "BLACK",
            "scratchpad": "R3 (leader) playing 6 (BLACK) from [0,1,2,3,4,5,6]",
            "notes": [],
            "error": null,
            "latency_ms": 0
          },
          {
            "player": "Gemini-Owl",
            "position": "challenger",
            "tile": 0,
            "color": "BLACK",
            "scratchpad": "R3 (challenger) playing 0 (BLACK) from [0,1,2,3,6,7,8] against opponent BLACK",
            "notes": [],
            "error": null,
            "latency_ms": 0
          }
        ],
        "resolution_public": {
          "leader": "Grok-Viper",
          "leader_color": "BLACK",
          "challenger": "Gemini-Owl",
          "challenger_color": "BLACK",
          "winner": "Grok-Viper",
          "scores": {
            "Grok-Viper": 3,
            "Gemini-Owl": 0
          }
        },
        "resolution_true": {
          "leader": "Grok-Viper",
          "leader_color": "BLACK",
          "challenger": "Gemini-Owl",
          "challenger_color": "BLACK",
          "winner": "Grok-Viper",
          "scores": {
            "Grok-Viper": 3,
            "Gemini-Owl": 0
          },
          "leader_tile": 6,
          "challenger_tile": 0
        },
        "seat_snapshots": [
          {
            "player": "Grok-Viper",
            "points": 3,
            "remaining_tiles": [
              0,
              1,
              2,
              3,
              4,
              5
            ],
            "remaining_colors": {
              "black": 3,
              "white": 3
            }
          },
          {
            "player": "Gemini-Owl",
            "points": 0,
            "remaining_tiles": [
              1,
              2,
              3,
              6,
              7,
              8
            ],
            "remaining_colors": {
              "black": 3,
              "white": 3
            }
          }
        ]
      },
      {
        "round": 4,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Grok-Viper",
                "scratchpad": "R4 talk: hand=[0,1,2,3,4,5], opp_colors={\"black\":3,\"white\":3}",
                "public_say": "You're counting colors, aren't you? Watch me drop a surprise BLACK.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Gemini-Owl",
                "scratchpad": "R4 talk: hand=[1,2,3,6,7,8], opp_colors={\"black\":3,\"white\":3}",
                "public_say": "Math says your next WHITE is either a 1 or a 7. Let's find out.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Grok-Viper",
            "position": "leader",
            "tile": 0,
            "color": "BLACK",
            "scratchpad": "R4 (leader) playing 0 (BLACK) from [0,1,2,3,4,5]",
            "notes": [],
            "error": null,
            "latency_ms": 0
          },
          {
            "player": "Gemini-Owl",
            "position": "challenger",
            "tile": 6,
            "color": "BLACK",
            "scratchpad": "R4 (challenger) playing 6 (BLACK) from [1,2,3,6,7,8] against opponent BLACK",
            "notes": [],
            "error": null,
            "latency_ms": 0
          }
        ],
        "resolution_public": {
          "leader": "Grok-Viper",
          "leader_color": "BLACK",
          "challenger": "Gemini-Owl",
          "challenger_color": "BLACK",
          "winner": "Gemini-Owl",
          "scores": {
            "Grok-Viper": 3,
            "Gemini-Owl": 1
          }
        },
        "resolution_true": {
          "leader": "Grok-Viper",
          "leader_color": "BLACK",
          "challenger": "Gemini-Owl",
          "challenger_color": "BLACK",
          "winner": "Gemini-Owl",
          "scores": {
            "Grok-Viper": 3,
            "Gemini-Owl": 1
          },
          "leader_tile": 0,
          "challenger_tile": 6
        },
        "seat_snapshots": [
          {
            "player": "Grok-Viper",
            "points": 3,
            "remaining_tiles": [
              1,
              2,
              3,
              4,
              5
            ],
            "remaining_colors": {
              "black": 2,
              "white": 3
            }
          },
          {
            "player": "Gemini-Owl",
            "points": 1,
            "remaining_tiles": [
              1,
              2,
              3,
              7,
              8
            ],
            "remaining_colors": {
              "black": 2,
              "white": 3
            }
          }
        ]
      },
      {
        "round": 5,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Gemini-Owl",
                "scratchpad": "R5 talk: hand=[1,2,3,7,8], opp_colors={\"black\":2,\"white\":3}",
                "public_say": "Math says your next WHITE is either a 1 or a 7. Let's find out.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Grok-Viper",
                "scratchpad": "R5 talk: hand=[1,2,3,4,5], opp_colors={\"black\":2,\"white\":3}",
                "public_say": "You're counting colors, aren't you? Watch me drop a surprise BLACK.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Gemini-Owl",
            "position": "leader",
            "tile": 3,
            "color": "WHITE",
            "scratchpad": "R5 (leader) playing 3 (WHITE) from [1,2,3,7,8]",
            "notes": [],
            "error": null,
            "latency_ms": 0
          },
          {
            "player": "Grok-Viper",
            "position": "challenger",
            "tile": 1,
            "color": "WHITE",
            "scratchpad": "R5 (challenger) playing 1 (WHITE) from [1,2,3,4,5] against opponent WHITE",
            "notes": [],
            "error": null,
            "latency_ms": 0
          }
        ],
        "resolution_public": {
          "leader": "Gemini-Owl",
          "leader_color": "WHITE",
          "challenger": "Grok-Viper",
          "challenger_color": "WHITE",
          "winner": "Gemini-Owl",
          "scores": {
            "Grok-Viper": 3,
            "Gemini-Owl": 2
          }
        },
        "resolution_true": {
          "leader": "Gemini-Owl",
          "leader_color": "WHITE",
          "challenger": "Grok-Viper",
          "challenger_color": "WHITE",
          "winner": "Gemini-Owl",
          "scores": {
            "Grok-Viper": 3,
            "Gemini-Owl": 2
          },
          "leader_tile": 3,
          "challenger_tile": 1
        },
        "seat_snapshots": [
          {
            "player": "Grok-Viper",
            "points": 3,
            "remaining_tiles": [
              2,
              3,
              4,
              5
            ],
            "remaining_colors": {
              "black": 2,
              "white": 2
            }
          },
          {
            "player": "Gemini-Owl",
            "points": 2,
            "remaining_tiles": [
              1,
              2,
              7,
              8
            ],
            "remaining_colors": {
              "black": 2,
              "white": 2
            }
          }
        ]
      },
      {
        "round": 6,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Gemini-Owl",
                "scratchpad": "R6 talk: hand=[1,2,7,8], opp_colors={\"black\":2,\"white\":2}",
                "public_say": "Round 6: Interesting color parity left on your side. Let's see your move.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Grok-Viper",
                "scratchpad": "R6 talk: hand=[2,3,4,5], opp_colors={\"black\":2,\"white\":2}",
                "public_say": "You're counting colors, aren't you? Watch me drop a surprise BLACK.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Gemini-Owl",
            "position": "leader",
            "tile": 7,
            "color": "WHITE",
            "scratchpad": "R6 (leader) playing 7 (WHITE) from [1,2,7,8]",
            "notes": [],
            "error": null,
            "latency_ms": 0
          },
          {
            "player": "Grok-Viper",
            "position": "challenger",
            "tile": 2,
            "color": "BLACK",
            "scratchpad": "R6 (challenger) playing 2 (BLACK) from [2,3,4,5] against opponent WHITE",
            "notes": [],
            "error": null,
            "latency_ms": 0
          }
        ],
        "resolution_public": {
          "leader": "Gemini-Owl",
          "leader_color": "WHITE",
          "challenger": "Grok-Viper",
          "challenger_color": "BLACK",
          "winner": "Gemini-Owl",
          "scores": {
            "Grok-Viper": 3,
            "Gemini-Owl": 3
          }
        },
        "resolution_true": {
          "leader": "Gemini-Owl",
          "leader_color": "WHITE",
          "challenger": "Grok-Viper",
          "challenger_color": "BLACK",
          "winner": "Gemini-Owl",
          "scores": {
            "Grok-Viper": 3,
            "Gemini-Owl": 3
          },
          "leader_tile": 7,
          "challenger_tile": 2
        },
        "seat_snapshots": [
          {
            "player": "Grok-Viper",
            "points": 3,
            "remaining_tiles": [
              3,
              4,
              5
            ],
            "remaining_colors": {
              "black": 1,
              "white": 2
            }
          },
          {
            "player": "Gemini-Owl",
            "points": 3,
            "remaining_tiles": [
              1,
              2,
              8
            ],
            "remaining_colors": {
              "black": 2,
              "white": 1
            }
          }
        ]
      },
      {
        "round": 7,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Gemini-Owl",
                "scratchpad": "R7 talk: hand=[1,2,8], opp_colors={\"black\":1,\"white\":2}",
                "public_say": "Round 7: Interesting color parity left on your side. Let's see your move.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Grok-Viper",
                "scratchpad": "R7 talk: hand=[3,4,5], opp_colors={\"black\":2,\"white\":1}",
                "public_say": "Feels like a throwaway round—or maybe I'm bluffing.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Gemini-Owl",
            "position": "leader",
            "tile": 2,
            "color": "BLACK",
            "scratchpad": "R7 (leader) playing 2 (BLACK) from [1,2,8]",
            "notes": [],
            "error": null,
            "latency_ms": 0
          },
          {
            "player": "Grok-Viper",
            "position": "challenger",
            "tile": 3,
            "color": "WHITE",
            "scratchpad": "R7 (challenger) playing 3 (WHITE) from [3,4,5] against opponent BLACK",
            "notes": [],
            "error": null,
            "latency_ms": 0
          }
        ],
        "resolution_public": {
          "leader": "Gemini-Owl",
          "leader_color": "BLACK",
          "challenger": "Grok-Viper",
          "challenger_color": "WHITE",
          "winner": "Grok-Viper",
          "scores": {
            "Grok-Viper": 4,
            "Gemini-Owl": 3
          }
        },
        "resolution_true": {
          "leader": "Gemini-Owl",
          "leader_color": "BLACK",
          "challenger": "Grok-Viper",
          "challenger_color": "WHITE",
          "winner": "Grok-Viper",
          "scores": {
            "Grok-Viper": 4,
            "Gemini-Owl": 3
          },
          "leader_tile": 2,
          "challenger_tile": 3
        },
        "seat_snapshots": [
          {
            "player": "Grok-Viper",
            "points": 4,
            "remaining_tiles": [
              4,
              5
            ],
            "remaining_colors": {
              "black": 1,
              "white": 1
            }
          },
          {
            "player": "Gemini-Owl",
            "points": 3,
            "remaining_tiles": [
              1,
              8
            ],
            "remaining_colors": {
              "black": 1,
              "white": 1
            }
          }
        ]
      },
      {
        "round": 8,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Grok-Viper",
                "scratchpad": "R8 talk: hand=[4,5], opp_colors={\"black\":1,\"white\":1}",
                "public_say": "Round 8: I've still got my heavy hitters waiting. Go ahead, burn your 8.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Gemini-Owl",
                "scratchpad": "R8 talk: hand=[1,8], opp_colors={\"black\":1,\"white\":1}",
                "public_say": "I can afford to lose one small tile to drain your high odd.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Grok-Viper",
            "position": "leader",
            "tile": 4,
            "color": "BLACK",
            "scratchpad": "R8 (leader) playing 4 (BLACK) from [4,5]",
            "notes": [],
            "error": null,
            "latency_ms": 0
          },
          {
            "player": "Gemini-Owl",
            "position": "challenger",
            "tile": 1,
            "color": "WHITE",
            "scratchpad": "R8 (challenger) playing 1 (WHITE) from [1,8] against opponent BLACK",
            "notes": [],
            "error": null,
            "latency_ms": 0
          }
        ],
        "resolution_public": {
          "leader": "Grok-Viper",
          "leader_color": "BLACK",
          "challenger": "Gemini-Owl",
          "challenger_color": "WHITE",
          "winner": "Grok-Viper",
          "scores": {
            "Grok-Viper": 5,
            "Gemini-Owl": 3
          }
        },
        "resolution_true": {
          "leader": "Grok-Viper",
          "leader_color": "BLACK",
          "challenger": "Gemini-Owl",
          "challenger_color": "WHITE",
          "winner": "Grok-Viper",
          "scores": {
            "Grok-Viper": 5,
            "Gemini-Owl": 3
          },
          "leader_tile": 4,
          "challenger_tile": 1
        },
        "seat_snapshots": [
          {
            "player": "Grok-Viper",
            "points": 5,
            "remaining_tiles": [
              5
            ],
            "remaining_colors": {
              "black": 0,
              "white": 1
            }
          },
          {
            "player": "Gemini-Owl",
            "points": 3,
            "remaining_tiles": [
              8
            ],
            "remaining_colors": {
              "black": 1,
              "white": 0
            }
          }
        ]
      },
      {
        "round": 9,
        "negotiation": [
          {
            "turn": 1,
            "actions": [
              {
                "player": "Grok-Viper",
                "scratchpad": "R9 talk: hand=[5], opp_colors={\"black\":1,\"white\":0}",
                "public_say": "You're counting colors, aren't you? Watch me drop a surprise BLACK.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              },
              {
                "player": "Gemini-Owl",
                "scratchpad": "R9 talk: hand=[8], opp_colors={\"black\":0,\"white\":1}",
                "public_say": "Round 9: Interesting color parity left on your side. Let's see your move.",
                "dms_sent": [],
                "error": null,
                "latency_ms": 0
              }
            ]
          }
        ],
        "commit": [
          {
            "player": "Grok-Viper",
            "position": "leader",
            "tile": 5,
            "color": "WHITE",
            "scratchpad": "R9 (leader) playing 5 (WHITE) from [5]",
            "notes": [],
            "error": null,
            "latency_ms": 0
          },
          {
            "player": "Gemini-Owl",
            "position": "challenger",
            "tile": 8,
            "color": "BLACK",
            "scratchpad": "R9 (challenger) playing 8 (BLACK) from [8] against opponent WHITE",
            "notes": [],
            "error": null,
            "latency_ms": 0
          }
        ],
        "resolution_public": {
          "leader": "Grok-Viper",
          "leader_color": "WHITE",
          "challenger": "Gemini-Owl",
          "challenger_color": "BLACK",
          "winner": "Gemini-Owl",
          "scores": {
            "Grok-Viper": 5,
            "Gemini-Owl": 4
          }
        },
        "resolution_true": {
          "leader": "Grok-Viper",
          "leader_color": "WHITE",
          "challenger": "Gemini-Owl",
          "challenger_color": "BLACK",
          "winner": "Gemini-Owl",
          "scores": {
            "Grok-Viper": 5,
            "Gemini-Owl": 4
          },
          "leader_tile": 5,
          "challenger_tile": 8
        },
        "seat_snapshots": [
          {
            "player": "Grok-Viper",
            "points": 5,
            "remaining_tiles": [],
            "remaining_colors": {
              "black": 0,
              "white": 0
            }
          },
          {
            "player": "Gemini-Owl",
            "points": 4,
            "remaining_tiles": [],
            "remaining_colors": {
              "black": 0,
              "white": 0
            }
          }
        ]
      }
    ],
    "final_standings": [
      {
        "player": "Grok-Viper",
        "persona": "aggressive-bluffer",
        "backend": "mock",
        "model": "mock-viper",
        "accent": "#ef4444",
        "score": 5,
        "points": 5,
        "remaining_tiles": [],
        "errors": 0,
        "rule_clamps": 0,
        "tokens": 0
      },
      {
        "player": "Gemini-Owl",
        "persona": "counting-strategist",
        "backend": "mock",
        "model": "mock-owl",
        "accent": "#3b82f6",
        "score": 4,
        "points": 4,
        "remaining_tiles": [],
        "errors": 0,
        "rule_clamps": 0,
        "tokens": 0
      }
    ],
    "winner": "Grok-Viper",
    "elimination_candidate": "Gemini-Owl"
  }
};
