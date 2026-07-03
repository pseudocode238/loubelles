TDV.PlayerAPI.defineScript({ "definitions": [
 {
  "frames": [
   {
    "sphere": {
     "class": "ImageResource",
     "levels": [
      {
       "height": 2976,
       "width": 5952,
       "class": "ImageResourceLevel",
       "url": "media/panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D_hq.jpeg"
      },
      {
       "height": 2001,
       "width": 4002,
       "class": "ImageResourceLevel",
       "url": "media/panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D.jpeg"
      }
     ]
    },
    "class": "SphericPanoramaFrame",
    "thumbnailUrl": "media/panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D_t.jpg",
    "overlays": [
     {
      "enabledInCardboard": true,
      "areas": [
       {
        "mapColor": "#FF0000",
        "class": "HotspotPanoramaOverlayArea",
        "click": "this.startPanoramaWithCamera(this.panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D, this.camera_3786ACC0_27A0_71C9_41C1_29D12578DC8D); this.mainPlayList.set('selectedIndex', 1)"
       }
      ],
      "id": "overlay_376556E1_2761_91CB_417B_E87899166B12",
      "maps": [
       {
        "hfov": 7.12,
        "class": "HotspotPanoramaOverlayMap",
        "yaw": 164.64,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 59,
           "width": 59,
           "class": "ImageResourceLevel",
           "url": "media/panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D_0_HS_0_0_0_map.gif"
          }
         ]
        },
        "pitch": -3.66
       }
      ],
      "useHandCursor": true,
      "data": {
       "label": "Image"
      },
      "class": "HotspotPanoramaOverlay",
      "rollOverDisplay": false,
      "items": [
       {
        "yaw": 164.64,
        "hfov": 7.12,
        "image": {
         "class": "ImageResource",
         "levels": [
          {
           "height": 119,
           "width": 118,
           "class": "ImageResourceLevel",
           "url": "media/panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D_0_HS_0_0.png"
          }
         ]
        },
        "class": "HotspotPanoramaOverlayImage",
        "pitch": -3.66
       }
      ]
     }
    ]
   }
  ],
  "partial": false,
  "id": "panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D",
  "pitch": 0,
  "hfovMax": 120,
  "class": "Panorama",
  "hfov": 360,
  "hfovMin": 60,
  "adjacentPanoramas": [
   {
    "backwardYaw": 14.34,
    "class": "AdjacentPanorama",
    "panorama": {
     "frames": [
      {
       "sphere": {
        "class": "ImageResource",
        "levels": [
         {
          "height": 2976,
          "width": 5952,
          "class": "ImageResourceLevel",
          "url": "media/panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D_hq.jpeg"
         },
         {
          "height": 2001,
          "width": 4002,
          "class": "ImageResourceLevel",
          "url": "media/panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D.jpeg"
         }
        ]
       },
       "class": "SphericPanoramaFrame",
       "thumbnailUrl": "media/panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D_t.jpg",
       "overlays": [
        {
         "enabledInCardboard": true,
         "areas": [
          {
           "mapColor": "#FF0000",
           "class": "HotspotPanoramaOverlayArea",
           "click": "this.startPanoramaWithCamera(this.panorama_2D030C32_2760_9049_41BF_DD73D0F36725, this.camera_379EDCCC_27A0_71D9_41C2_14188A3FBC0B); this.mainPlayList.set('selectedIndex', 2)"
          }
         ],
         "id": "overlay_2885CF23_2767_904F_419F_EFF12B09DA3A",
         "maps": [
          {
           "hfov": 6.97,
           "class": "HotspotPanoramaOverlayMap",
           "yaw": 135.62,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 59,
              "width": 59,
              "class": "ImageResourceLevel",
              "url": "media/panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D_0_HS_0_0_0_map.gif"
             }
            ]
           },
           "pitch": -12.34
          }
         ],
         "useHandCursor": true,
         "data": {
          "label": "Image"
         },
         "class": "HotspotPanoramaOverlay",
         "rollOverDisplay": false,
         "items": [
          {
           "yaw": 135.62,
           "hfov": 6.97,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 119,
              "width": 118,
              "class": "ImageResourceLevel",
              "url": "media/panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D_0_HS_0_0.png"
             }
            ]
           },
           "class": "HotspotPanoramaOverlayImage",
           "pitch": -12.34
          }
         ]
        },
        {
         "enabledInCardboard": true,
         "areas": [
          {
           "mapColor": "#FF0000",
           "class": "HotspotPanoramaOverlayArea",
           "click": "this.startPanoramaWithCamera(this.panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D, this.camera_37A85CD8_27A0_71F9_41B1_D94A20C1C622); this.mainPlayList.set('selectedIndex', 0)"
          }
         ],
         "id": "overlay_284E3CE6_2760_91C9_41AA_5FB35C8A4C4F",
         "maps": [
          {
           "hfov": 7.13,
           "class": "HotspotPanoramaOverlayMap",
           "yaw": 14.34,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 59,
              "width": 59,
              "class": "ImageResourceLevel",
              "url": "media/panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D_0_HS_1_0_0_map.gif"
             }
            ]
           },
           "pitch": -2.71
          }
         ],
         "useHandCursor": true,
         "data": {
          "label": "Image"
         },
         "class": "HotspotPanoramaOverlay",
         "rollOverDisplay": false,
         "items": [
          {
           "yaw": 14.34,
           "hfov": 7.13,
           "image": {
            "class": "ImageResource",
            "levels": [
             {
              "height": 119,
              "width": 118,
              "class": "ImageResourceLevel",
              "url": "media/panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D_0_HS_1_0.png"
             }
            ]
           },
           "class": "HotspotPanoramaOverlayImage",
           "pitch": -2.71
          }
         ]
        }
       ]
      }
     ],
     "partial": false,
     "id": "panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D",
     "pitch": 0,
     "hfovMax": 120,
     "class": "Panorama",
     "hfov": 360,
     "hfovMin": 60,
     "adjacentPanoramas": [
      {
       "backwardYaw": -163.84,
       "class": "AdjacentPanorama",
       "panorama": {
        "frames": [
         {
          "sphere": {
           "class": "ImageResource",
           "levels": [
            {
             "height": 2976,
             "width": 5952,
             "class": "ImageResourceLevel",
             "url": "media/panorama_2D030C32_2760_9049_41BF_DD73D0F36725_hq.jpeg"
            },
            {
             "height": 2001,
             "width": 4002,
             "class": "ImageResourceLevel",
             "url": "media/panorama_2D030C32_2760_9049_41BF_DD73D0F36725.jpeg"
            }
           ]
          },
          "class": "SphericPanoramaFrame",
          "thumbnailUrl": "media/panorama_2D030C32_2760_9049_41BF_DD73D0F36725_t.jpg",
          "overlays": [
           {
            "enabledInCardboard": true,
            "areas": [
             {
              "mapColor": "#FF0000",
              "class": "HotspotPanoramaOverlayArea",
              "click": "this.startPanoramaWithCamera(this.panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB, this.camera_37BCBCF1_27A0_71CB_41C1_703C01BD5F92); this.mainPlayList.set('selectedIndex', 3); this.mainPlayList.set('selectedIndex', 3)"
             }
            ],
            "id": "overlay_283A5070_2760_B0C9_41A5_A2A5C58EA580",
            "maps": [
             {
              "hfov": 12.06,
              "class": "HotspotPanoramaOverlayMap",
              "yaw": 101.51,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 101,
                 "width": 102,
                 "class": "ImageResourceLevel",
                 "url": "media/panorama_2D030C32_2760_9049_41BF_DD73D0F36725_0_HS_0_0_0_map.gif"
                }
               ]
              },
              "pitch": -13.09
             }
            ],
            "useHandCursor": true,
            "data": {
             "label": "Image"
            },
            "class": "HotspotPanoramaOverlay",
            "rollOverDisplay": false,
            "items": [
             {
              "yaw": 101.51,
              "hfov": 12.06,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 202,
                 "width": 204,
                 "class": "ImageResourceLevel",
                 "url": "media/panorama_2D030C32_2760_9049_41BF_DD73D0F36725_0_HS_0_0.png"
                }
               ]
              },
              "class": "HotspotPanoramaOverlayImage",
              "pitch": -13.09
             }
            ]
           },
           {
            "enabledInCardboard": true,
            "areas": [
             {
              "mapColor": "#FF0000",
              "class": "HotspotPanoramaOverlayArea",
              "click": "this.startPanoramaWithCamera(this.panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D, this.camera_37A58CE5_27A0_71CB_41C1_3E06786C152E); this.mainPlayList.set('selectedIndex', 1)"
             }
            ],
            "id": "overlay_28D8A4BD_2760_91BB_41A2_AC2085125B94",
            "maps": [
             {
              "hfov": 7.32,
              "class": "HotspotPanoramaOverlayMap",
              "yaw": -163.84,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 52,
                 "width": 61,
                 "class": "ImageResourceLevel",
                 "url": "media/panorama_2D030C32_2760_9049_41BF_DD73D0F36725_0_HS_1_0_0_map.gif"
                }
               ]
              },
              "pitch": -10.14
             }
            ],
            "useHandCursor": true,
            "data": {
             "label": "Image"
            },
            "class": "HotspotPanoramaOverlay",
            "rollOverDisplay": false,
            "items": [
             {
              "yaw": -163.84,
              "hfov": 7.32,
              "image": {
               "class": "ImageResource",
               "levels": [
                {
                 "height": 104,
                 "width": 123,
                 "class": "ImageResourceLevel",
                 "url": "media/panorama_2D030C32_2760_9049_41BF_DD73D0F36725_0_HS_1_0.png"
                }
               ]
              },
              "class": "HotspotPanoramaOverlayImage",
              "pitch": -10.14
             }
            ]
           }
          ]
         }
        ],
        "partial": false,
        "id": "panorama_2D030C32_2760_9049_41BF_DD73D0F36725",
        "pitch": 0,
        "hfovMax": 120,
        "class": "Panorama",
        "hfov": 360,
        "hfovMin": 60,
        "adjacentPanoramas": [
         {
          "backwardYaw": 135.62,
          "class": "AdjacentPanorama",
          "panorama": "this.panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D",
          "distance": 1,
          "yaw": -163.84
         },
         {
          "backwardYaw": -160.85,
          "class": "AdjacentPanorama",
          "panorama": {
           "frames": [
            {
             "sphere": {
              "class": "ImageResource",
              "levels": [
               {
                "height": 2976,
                "width": 5952,
                "class": "ImageResourceLevel",
                "url": "media/panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB_hq.jpeg"
               },
               {
                "height": 2001,
                "width": 4002,
                "class": "ImageResourceLevel",
                "url": "media/panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB.jpeg"
               }
              ]
             },
             "class": "SphericPanoramaFrame",
             "thumbnailUrl": "media/panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB_t.jpg",
             "overlays": [
              {
               "enabledInCardboard": true,
               "areas": [
                {
                 "mapColor": "#FF0000",
                 "class": "HotspotPanoramaOverlayArea",
                 "click": "this.startPanoramaWithCamera(this.panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F, this.camera_37C13D09_27A0_705B_41B5_E8F9510EC14F); this.mainPlayList.set('selectedIndex', 4)"
                }
               ],
               "id": "overlay_2851C1F0_2760_F3C9_41B5_0322AE02E1DE",
               "maps": [
                {
                 "hfov": 12.3,
                 "class": "HotspotPanoramaOverlayMap",
                 "yaw": 13.55,
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "height": 101,
                    "width": 102,
                    "class": "ImageResourceLevel",
                    "url": "media/panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB_0_HS_0_0_0_map.gif"
                   }
                  ]
                 },
                 "pitch": -6.55
                }
               ],
               "useHandCursor": true,
               "data": {
                "label": "Image"
               },
               "class": "HotspotPanoramaOverlay",
               "rollOverDisplay": false,
               "items": [
                {
                 "yaw": 13.55,
                 "hfov": 12.3,
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "height": 202,
                    "width": 204,
                    "class": "ImageResourceLevel",
                    "url": "media/panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB_0_HS_0_0.png"
                   }
                  ]
                 },
                 "class": "HotspotPanoramaOverlayImage",
                 "pitch": -6.55
                }
               ]
              },
              {
               "enabledInCardboard": true,
               "areas": [
                {
                 "mapColor": "#FF0000",
                 "class": "HotspotPanoramaOverlayArea",
                 "click": "this.startPanoramaWithCamera(this.panorama_2D030C32_2760_9049_41BF_DD73D0F36725, this.camera_37B66CFD_27A0_71BB_41A1_C4803FD5A9AA); this.mainPlayList.set('selectedIndex', 2)"
                }
               ],
               "id": "overlay_29CFE49E_2761_B079_419A_1C27845DE43D",
               "maps": [
                {
                 "hfov": 6.97,
                 "class": "HotspotPanoramaOverlayMap",
                 "yaw": -160.85,
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "height": 57,
                    "width": 58,
                    "class": "ImageResourceLevel",
                    "url": "media/panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB_0_HS_1_0_0_map.gif"
                   }
                  ]
                 },
                 "pitch": -6.33
                }
               ],
               "useHandCursor": true,
               "data": {
                "label": "Image"
               },
               "class": "HotspotPanoramaOverlay",
               "rollOverDisplay": false,
               "items": [
                {
                 "yaw": -160.85,
                 "hfov": 6.97,
                 "image": {
                  "class": "ImageResource",
                  "levels": [
                   {
                    "height": 115,
                    "width": 116,
                    "class": "ImageResourceLevel",
                    "url": "media/panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB_0_HS_1_0.png"
                   }
                  ]
                 },
                 "class": "HotspotPanoramaOverlayImage",
                 "pitch": -6.33
                }
               ]
              }
             ]
            }
           ],
           "partial": false,
           "id": "panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB",
           "pitch": 0,
           "hfovMax": 120,
           "class": "Panorama",
           "hfov": 360,
           "hfovMin": 60,
           "adjacentPanoramas": [
            {
             "backwardYaw": 101.51,
             "class": "AdjacentPanorama",
             "panorama": "this.panorama_2D030C32_2760_9049_41BF_DD73D0F36725",
             "distance": 1,
             "yaw": -160.85
            },
            {
             "backwardYaw": 114.33,
             "class": "AdjacentPanorama",
             "panorama": {
              "frames": [
               {
                "sphere": {
                 "class": "ImageResource",
                 "levels": [
                  {
                   "height": 2976,
                   "width": 5952,
                   "class": "ImageResourceLevel",
                   "url": "media/panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F_hq.jpeg"
                  },
                  {
                   "height": 2001,
                   "width": 4002,
                   "class": "ImageResourceLevel",
                   "url": "media/panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F.jpeg"
                  }
                 ]
                },
                "class": "SphericPanoramaFrame",
                "thumbnailUrl": "media/panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F_t.jpg",
                "overlays": [
                 {
                  "enabledInCardboard": true,
                  "areas": [
                   {
                    "mapColor": "#FF0000",
                    "class": "HotspotPanoramaOverlayArea",
                    "click": "this.startPanoramaWithCamera(this.panorama_2D35336C_2761_90D9_418D_AE8C5A834F63, this.camera_3781CCB4_27A0_7049_4154_A27C500107D8); this.mainPlayList.set('selectedIndex', 5)"
                   }
                  ],
                  "id": "overlay_298497C1_2761_9FCB_41A0_08540BA16C57",
                  "maps": [
                   {
                    "hfov": 12.01,
                    "class": "HotspotPanoramaOverlayMap",
                    "yaw": 22.83,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "height": 101,
                       "width": 102,
                       "class": "ImageResourceLevel",
                       "url": "media/panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F_0_HS_0_0_0_map.gif"
                      }
                     ]
                    },
                    "pitch": -14.12
                   }
                  ],
                  "useHandCursor": true,
                  "data": {
                   "label": "Image"
                  },
                  "class": "HotspotPanoramaOverlay",
                  "rollOverDisplay": false,
                  "items": [
                   {
                    "yaw": 22.83,
                    "hfov": 12.01,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "height": 202,
                       "width": 204,
                       "class": "ImageResourceLevel",
                       "url": "media/panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F_0_HS_0_0.png"
                      }
                     ]
                    },
                    "class": "HotspotPanoramaOverlayImage",
                    "pitch": -14.12
                   }
                  ]
                 },
                 {
                  "enabledInCardboard": true,
                  "areas": [
                   {
                    "mapColor": "#FF0000",
                    "class": "HotspotPanoramaOverlayArea",
                    "click": "this.startPanoramaWithCamera(this.panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB, this.camera_378A6CA8_27A0_7059_41AC_6A02F5662A09); this.mainPlayList.set('selectedIndex', 3)"
                   }
                  ],
                  "id": "overlay_29DC5FE3_276F_8FCF_41B2_3B7642145A89",
                  "maps": [
                   {
                    "hfov": 6.97,
                    "class": "HotspotPanoramaOverlayMap",
                    "yaw": 114.33,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "height": 57,
                       "width": 58,
                       "class": "ImageResourceLevel",
                       "url": "media/panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F_0_HS_1_0_0_map.gif"
                      }
                     ]
                    },
                    "pitch": -6.89
                   }
                  ],
                  "useHandCursor": true,
                  "data": {
                   "label": "Image"
                  },
                  "class": "HotspotPanoramaOverlay",
                  "rollOverDisplay": false,
                  "items": [
                   {
                    "yaw": 114.33,
                    "hfov": 6.97,
                    "image": {
                     "class": "ImageResource",
                     "levels": [
                      {
                       "height": 115,
                       "width": 116,
                       "class": "ImageResourceLevel",
                       "url": "media/panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F_0_HS_1_0.png"
                      }
                     ]
                    },
                    "class": "HotspotPanoramaOverlayImage",
                    "pitch": -6.89
                   }
                  ]
                 }
                ]
               }
              ],
              "partial": false,
              "id": "panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F",
              "pitch": 0,
              "hfovMax": 120,
              "class": "Panorama",
              "hfov": 360,
              "hfovMin": 60,
              "adjacentPanoramas": [
               {
                "backwardYaw": 13.55,
                "class": "AdjacentPanorama",
                "panorama": "this.panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB",
                "distance": 1,
                "yaw": 114.33
               },
               {
                "backwardYaw": 165.93,
                "class": "AdjacentPanorama",
                "panorama": {
                 "frames": [
                  {
                   "sphere": {
                    "class": "ImageResource",
                    "levels": [
                     {
                      "height": 2976,
                      "width": 5952,
                      "class": "ImageResourceLevel",
                      "url": "media/panorama_2D35336C_2761_90D9_418D_AE8C5A834F63_hq.jpeg"
                     },
                     {
                      "height": 2001,
                      "width": 4002,
                      "class": "ImageResourceLevel",
                      "url": "media/panorama_2D35336C_2761_90D9_418D_AE8C5A834F63.jpeg"
                     }
                    ]
                   },
                   "class": "SphericPanoramaFrame",
                   "thumbnailUrl": "media/panorama_2D35336C_2761_90D9_418D_AE8C5A834F63_t.jpg",
                   "overlays": [
                    {
                     "enabledInCardboard": true,
                     "areas": [
                      {
                       "mapColor": "#FF0000",
                       "class": "HotspotPanoramaOverlayArea",
                       "click": "this.startPanoramaWithCamera(this.panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F, this.camera_28774C9C_27A0_7079_41B2_F23D0E8C9E8F); this.mainPlayList.set('selectedIndex', 4)"
                      }
                     ],
                     "id": "overlay_2A8AF3E8_2763_B7D9_4133_827271893CC0",
                     "maps": [
                      {
                       "hfov": 12.34,
                       "class": "HotspotPanoramaOverlayMap",
                       "yaw": 165.93,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "height": 101,
                          "width": 102,
                          "class": "ImageResourceLevel",
                          "url": "media/panorama_2D35336C_2761_90D9_418D_AE8C5A834F63_0_HS_0_0_0_map.gif"
                         }
                        ]
                       },
                       "pitch": -4.77
                      }
                     ],
                     "useHandCursor": true,
                     "data": {
                      "label": "Image"
                     },
                     "class": "HotspotPanoramaOverlay",
                     "rollOverDisplay": false,
                     "items": [
                      {
                       "yaw": 165.93,
                       "hfov": 12.34,
                       "image": {
                        "class": "ImageResource",
                        "levels": [
                         {
                          "height": 202,
                          "width": 204,
                          "class": "ImageResourceLevel",
                          "url": "media/panorama_2D35336C_2761_90D9_418D_AE8C5A834F63_0_HS_0_0.png"
                         }
                        ]
                       },
                       "class": "HotspotPanoramaOverlayImage",
                       "pitch": -4.77
                      }
                     ]
                    }
                   ]
                  }
                 ],
                 "partial": false,
                 "id": "panorama_2D35336C_2761_90D9_418D_AE8C5A834F63",
                 "pitch": 0,
                 "hfovMax": 120,
                 "class": "Panorama",
                 "hfov": 360,
                 "hfovMin": 60,
                 "adjacentPanoramas": [
                  {
                   "backwardYaw": 22.83,
                   "class": "AdjacentPanorama",
                   "panorama": "this.panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F",
                   "distance": 1,
                   "yaw": 165.93
                  }
                 ],
                 "thumbnailUrl": "media/panorama_2D35336C_2761_90D9_418D_AE8C5A834F63_t.jpg",
                 "label": "20260703_175509_111",
                 "vfov": 180
                },
                "distance": 1,
                "yaw": 22.83
               }
              ],
              "thumbnailUrl": "media/panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F_t.jpg",
              "label": "20260703_175457_000",
              "vfov": 180
             },
             "distance": 1,
             "yaw": 13.55
            }
           ],
           "thumbnailUrl": "media/panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB_t.jpg",
           "label": "20260703_175444_700",
           "vfov": 180
          },
          "distance": 1,
          "yaw": 101.51
         }
        ],
        "thumbnailUrl": "media/panorama_2D030C32_2760_9049_41BF_DD73D0F36725_t.jpg",
        "label": "20260703_175429_139",
        "vfov": 180
       },
       "distance": 1,
       "yaw": 135.62
      },
      {
       "backwardYaw": 164.64,
       "class": "AdjacentPanorama",
       "panorama": "this.panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D",
       "distance": 1,
       "yaw": 14.34
      }
     ],
     "thumbnailUrl": "media/panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D_t.jpg",
     "label": "20260703_175411_387",
     "vfov": 180
    },
    "distance": 1,
    "yaw": 164.64
   }
  ],
  "thumbnailUrl": "media/panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D_t.jpg",
  "label": "20260703_175352_644",
  "vfov": 180
 },
 {
  "displayPlaybackBar": true,
  "id": "MainViewerPanoramaPlayer",
  "viewerArea": "this.MainViewer",
  "touchControlMode": "drag_rotation",
  "mouseControlMode": "drag_acceleration",
  "class": "PanoramaPlayer",
  "preloadEnabled": false,
  "gyroscopeVerticalDraggingEnabled": true
 },
 {
  "id": "panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D_camera",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D",
 {
  "id": "panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D_camera",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_2D030C32_2760_9049_41BF_DD73D0F36725",
 {
  "id": "panorama_2D030C32_2760_9049_41BF_DD73D0F36725_camera",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB",
 {
  "id": "panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB_camera",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F",
 {
  "id": "panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F_camera",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 0,
   "pitch": 0
  }
 },
 "this.panorama_2D35336C_2761_90D9_418D_AE8C5A834F63",
 {
  "id": "panorama_2D35336C_2761_90D9_418D_AE8C5A834F63_camera",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 165.25,
   "pitch": -4.5
  }
 },
 {
  "class": "PlayList",
  "id": "mainPlayList",
  "items": [
   {
    "camera": "this.panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D_camera",
    "media": "this.panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 0, 1)",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "camera": "this.panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D_camera",
    "media": "this.panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 1, 2)",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "camera": "this.panorama_2D030C32_2760_9049_41BF_DD73D0F36725_camera",
    "media": "this.panorama_2D030C32_2760_9049_41BF_DD73D0F36725",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 2, 3)",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "camera": "this.panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB_camera",
    "media": "this.panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 3, 4)",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "camera": "this.panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F_camera",
    "media": "this.panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 4, 5)",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "camera": "this.panorama_2D35336C_2761_90D9_418D_AE8C5A834F63_camera",
    "media": "this.panorama_2D35336C_2761_90D9_418D_AE8C5A834F63",
    "begin": "this.setEndToItemIndex(this.mainPlayList, 5, 0)",
    "class": "PanoramaPlayListItem",
    "end": "this.trigger('tourEnded')",
    "player": "this.MainViewerPanoramaPlayer"
   }
  ]
 },
 {
  "class": "PlayList",
  "id": "playList_29E4B687_2761_9057_4193_F6CF0973BFE0",
  "items": [
   {
    "camera": "this.panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D_camera",
    "media": "this.panorama_2EAFA2BF_2760_F1B6_41BE_D6E3658DEE5D",
    "begin": "this.setEndToItemIndex(this.playList_29E4B687_2761_9057_4193_F6CF0973BFE0, 0, 1)",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "camera": "this.panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D_camera",
    "media": "this.panorama_2DCF0235_2760_904B_41B5_1F826FA3FD5D",
    "begin": "this.setEndToItemIndex(this.playList_29E4B687_2761_9057_4193_F6CF0973BFE0, 1, 2)",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "camera": "this.panorama_2D030C32_2760_9049_41BF_DD73D0F36725_camera",
    "media": "this.panorama_2D030C32_2760_9049_41BF_DD73D0F36725",
    "begin": "this.setEndToItemIndex(this.playList_29E4B687_2761_9057_4193_F6CF0973BFE0, 2, 3)",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "camera": "this.panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB_camera",
    "media": "this.panorama_2D35445F_2760_70F7_41AC_2A23F5E295EB",
    "begin": "this.setEndToItemIndex(this.playList_29E4B687_2761_9057_4193_F6CF0973BFE0, 3, 4)",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "camera": "this.panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F_camera",
    "media": "this.panorama_2D09BBEE_2760_77D6_41C3_127A2908C47F",
    "begin": "this.setEndToItemIndex(this.playList_29E4B687_2761_9057_4193_F6CF0973BFE0, 4, 5)",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   },
   {
    "camera": "this.panorama_2D35336C_2761_90D9_418D_AE8C5A834F63_camera",
    "media": "this.panorama_2D35336C_2761_90D9_418D_AE8C5A834F63",
    "begin": "this.setEndToItemIndex(this.playList_29E4B687_2761_9057_4193_F6CF0973BFE0, 5, 0)",
    "class": "PanoramaPlayListItem",
    "player": "this.MainViewerPanoramaPlayer"
   }
  ]
 },
 {
  "id": "camera_28774C9C_27A0_7079_41B2_F23D0E8C9E8F",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -157.17,
   "pitch": 0
  }
 },
 {
  "id": "camera_378A6CA8_27A0_7059_41AC_6A02F5662A09",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -166.45,
   "pitch": 0
  }
 },
 {
  "id": "camera_3781CCB4_27A0_7049_4154_A27C500107D8",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -14.07,
   "pitch": 0
  }
 },
 {
  "id": "camera_3786ACC0_27A0_71C9_41C1_29D12578DC8D",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -165.66,
   "pitch": 0
  }
 },
 {
  "id": "camera_379EDCCC_27A0_71D9_41C2_14188A3FBC0B",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 16.16,
   "pitch": 0
  }
 },
 {
  "id": "camera_37A85CD8_27A0_71F9_41B1_D94A20C1C622",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -15.36,
   "pitch": 0
  }
 },
 {
  "id": "camera_37A58CE5_27A0_71CB_41C1_3E06786C152E",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -44.38,
   "pitch": 0
  }
 },
 {
  "id": "camera_37BCBCF1_27A0_71CB_41C1_703C01BD5F92",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": 19.15,
   "pitch": 0
  }
 },
 {
  "id": "camera_37B66CFD_27A0_71BB_41A1_C4803FD5A9AA",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -78.49,
   "pitch": 0
  }
 },
 {
  "id": "camera_37C13D09_27A0_705B_41B5_E8F9510EC14F",
  "initialSequence": {
   "class": "PanoramaCameraSequence",
   "movements": [
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_in",
     "yawDelta": 18.5
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "linear",
     "yawDelta": 323
    },
    {
     "yawSpeed": 7.96,
     "class": "DistancePanoramaCameraMovement",
     "easing": "cubic_out",
     "yawDelta": 18.5
    }
   ],
   "restartMovementOnUserInteraction": false
  },
  "automaticZoomSpeed": 10,
  "class": "PanoramaCamera",
  "initialPosition": {
   "class": "PanoramaCameraPosition",
   "yaw": -65.67,
   "pitch": 0
  }
 }
], "children": [
 {
  "toolTipPaddingLeft": 6,
  "toolTipPaddingRight": 6,
  "borderSize": 0,
  "toolTipOpacity": 1,
  "paddingRight": 0,
  "paddingLeft": 0,
  "toolTipDisplayTime": 600,
  "transitionMode": "blending",
  "toolTipFontFamily": "Arial",
  "playbackBarProgressBorderRadius": 0,
  "toolTipTextShadowOpacity": 0,
  "toolTipPaddingTop": 4,
  "progressBorderSize": 0,
  "minWidth": 100,
  "playbackBarHeadShadowBlurRadius": 3,
  "borderRadius": 0,
  "toolTipTextShadowBlurRadius": 3,
  "playbackBarHeadBackgroundColorDirection": "vertical",
  "playbackBarHeadBackgroundColorRatios": [
   0,
   1
  ],
  "toolTipShadowSpread": 0,
  "toolTipBackgroundColor": "#F6F6F6",
  "toolTipShadowOpacity": 1,
  "progressBarBackgroundColorDirection": "vertical",
  "playbackBarHeadShadowVerticalLength": 0,
  "playbackBarProgressOpacity": 1,
  "playbackBarBottom": 5,
  "playbackBarBorderSize": 0,
  "playbackBarHeadShadowColor": "#000000",
  "toolTipFontColor": "#606060",
  "paddingBottom": 0,
  "progressBarBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarHeadBorderRadius": 0,
  "toolTipShadowVerticalLength": 0,
  "playbackBarProgressBackgroundColor": [
   "#3399FF"
  ],
  "playbackBarHeadBorderSize": 0,
  "progressBarOpacity": 1,
  "progressBackgroundColorDirection": "vertical",
  "toolTipFontSize": 12,
  "playbackBarProgressBackgroundColorDirection": "vertical",
  "shadow": false,
  "playbackBarBorderColor": "#FFFFFF",
  "playbackBarHeadBorderColor": "#000000",
  "playbackBarHeadShadowOpacity": 0.7,
  "playbackBarProgressBorderSize": 0,
  "toolTipTextShadowColor": "#000000",
  "progressBarBorderRadius": 0,
  "height": "100%",
  "playbackBarHeadShadow": true,
  "width": "100%",
  "class": "ViewerArea",
  "toolTipShadowBlurRadius": 3,
  "toolTipShadowHorizontalLength": 0,
  "progressBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarLeft": 0,
  "paddingTop": 0,
  "playbackBarHeadHeight": 15,
  "toolTipShadowColor": "#333333",
  "progressBackgroundColorRatios": [
   0
  ],
  "progressRight": 0,
  "minHeight": 50,
  "progressBarBorderColor": "#000000",
  "progressBarBackgroundColorRatios": [
   0
  ],
  "playbackBarBackgroundColor": [
   "#FFFFFF"
  ],
  "playbackBarHeight": 10,
  "progressBorderRadius": 0,
  "progressBackgroundOpacity": 1,
  "playbackBarHeadBackgroundColor": [
   "#111111",
   "#666666"
  ],
  "progressLeft": 0,
  "toolTipPaddingBottom": 4,
  "playbackBarHeadOpacity": 1,
  "progressBorderColor": "#000000",
  "id": "MainViewer",
  "playbackBarBorderRadius": 0,
  "playbackBarHeadWidth": 6,
  "progressOpacity": 1,
  "toolTipBorderColor": "#767676",
  "playbackBarProgressBorderColor": "#000000",
  "toolTipBorderRadius": 3,
  "playbackBarBackgroundColorDirection": "vertical",
  "toolTipFontWeight": "normal",
  "progressBarBorderSize": 0,
  "transitionDuration": 500,
  "playbackBarBackgroundOpacity": 1,
  "playbackBarProgressBackgroundColorRatios": [
   0
  ],
  "toolTipFontStyle": "normal",
  "playbackBarRight": 0,
  "progressBottom": 0,
  "toolTipBorderSize": 1,
  "progressHeight": 10,
  "playbackBarHeadShadowHorizontalLength": 0,
  "playbackBarOpacity": 1
 },
 {
  "children": [
   {
    "verticalAlign": "top",
    "borderSize": 0,
    "paddingLeft": 20,
    "shadow": false,
    "paddingRight": 20,
    "itemPaddingTop": 3,
    "scrollBarColor": "#FFFFFF",
    "itemLabelGap": 5,
    "backgroundColor": [
     "#000000"
    ],
    "maxHeight": 600,
    "itemThumbnailShadowBlurRadius": 4,
    "selectedItemLabelFontWeight": "bold",
    "class": "ThumbnailList",
    "gap": 10,
    "minWidth": 0,
    "itemPaddingRight": 3,
    "itemLabelFontColor": "#FFFFFF",
    "itemLabelFontFamily": "Arial",
    "paddingTop": 10,
    "playList": "this.playList_29E4B687_2761_9057_4193_F6CF0973BFE0",
    "borderRadius": 5,
    "itemBackgroundColorDirection": "vertical",
    "backgroundColorRatios": [
     0
    ],
    "backgroundColorDirection": "vertical",
    "scrollBarWidth": 10,
    "minHeight": 0,
    "maxWidth": 800,
    "itemThumbnailShadowColor": "#000000",
    "itemMode": "normal",
    "itemVerticalAlign": "middle",
    "scrollBarMargin": 2,
    "itemThumbnailBorderRadius": 5,
    "layout": "horizontal",
    "itemHorizontalAlign": "center",
    "itemOpacity": 1,
    "itemThumbnailShadowVerticalLength": 3,
    "itemThumbnailShadow": true,
    "horizontalAlign": "left",
    "itemLabelTextDecoration": "none",
    "backgroundOpacity": 0.2,
    "itemBorderRadius": 0,
    "itemThumbnailOpacity": 1,
    "itemLabelFontStyle": "normal",
    "itemBackgroundColor": [],
    "itemThumbnailShadowOpacity": 0.8,
    "paddingBottom": 10,
    "itemLabelHorizontalAlign": "center",
    "itemThumbnailWidth": 100,
    "itemLabelFontWeight": "normal",
    "data": {
     "name": "ThumbnailList444"
    },
    "itemLabelFontSize": 14,
    "itemThumbnailHeight": 75,
    "scrollBarOpacity": 0.5,
    "itemThumbnailScaleMode": "fit_outside",
    "itemThumbnailShadowHorizontalLength": 3,
    "itemThumbnailShadowSpread": 1,
    "itemPaddingLeft": 3,
    "itemPaddingBottom": 3,
    "itemBackgroundOpacity": 0,
    "itemBackgroundColorRatios": [],
    "scrollBarVisible": "rollOver",
    "itemLabelPosition": "bottom"
   }
  ],
  "overflow": "visible",
  "verticalAlign": "bottom",
  "paddingRight": 0,
  "scrollBarVisible": "rollOver",
  "scrollBarColor": "#000000",
  "paddingLeft": 0,
  "height": 200,
  "class": "Container",
  "gap": 10,
  "minWidth": 20,
  "paddingTop": 0,
  "scrollBarWidth": 10,
  "borderRadius": 0,
  "horizontalAlign": "center",
  "minHeight": 20,
  "scrollBarMargin": 2,
  "layout": "horizontal",
  "bottom": 0,
  "backgroundOpacity": 0,
  "data": {
   "name": "Container443"
  },
  "creationPolicy": "delayed",
  "paddingBottom": 0,
  "left": 0,
  "scrollBarOpacity": 0.5,
  "right": 0,
  "borderSize": 0,
  "contentOpaque": false,
  "shadow": false
 }
], 
 "start": "this.syncPlaylists([this.playList_29E4B687_2761_9057_4193_F6CF0973BFE0,this.mainPlayList]); this.mainPlayList.set('selectedIndex', 0)",
 "mouseWheelEnabled": true,
 "overflow": "visible",
 "verticalAlign": "top",
 "paddingRight": 0,
 "scrollBarVisible": "rollOver",
 "paddingLeft": 0,
 "vrPolyfillScale": 0.5,
 "height": "100%",
 "class": "Player",
 "scrollBarColor": "#000000",
 "minWidth": 20,
 "paddingTop": 0,
 "borderRadius": 0,
 "mobileMipmappingEnabled": false,
 "gap": 10,
 "minHeight": 20,
 "width": "100%",
 "scrollBarMargin": 2,
 "scripts": {
  "updateMediaLabelFromPlayList": function(playList, htmlText, playListItemStopToDispose){  var changeFunction = function(){ var index = playList.get('selectedIndex'); if(index >= 0){ var beginFunction = function(){ playListItem.unbind('begin', beginFunction); setMediaLabel(index); }; var setMediaLabel = function(index){ var media = playListItem.get('media'); var text = media.get('data'); if(!text) text = media.get('label'); setHtml(text); }; var setHtml = function(text){ if(text !== undefined) { htmlText.set('html', '<div style=\"text-align:left\"><SPAN STYLE=\"color:#FFFFFF;font-size:12px;font-family:Verdana\"><span color=\"white\" font-family=\"Verdana\" font-size=\"12px\">' + text + '</SPAN></div>'); } else { htmlText.set('html', ''); } }; var playListItem = playList.get('items')[index]; if(htmlText.get('html')){ setHtml('Loading...'); playListItem.bind('begin', beginFunction); } else{ setMediaLabel(index); } } }; var disposeFunction = function(){ htmlText.set('html', undefined); playList.unbind('change', changeFunction, this); playListItemStopToDispose.unbind('stop', disposeFunction, this); }; if(playListItemStopToDispose){ playListItemStopToDispose.bind('stop', disposeFunction, this); } playList.bind('change', changeFunction, this); changeFunction(); },
  "pauseGlobalAudiosWhilePlayItem": function(playList, index, caller){  var audios = window.currentGlobalAudios; if(!audios) return; var resumeFunction = this.resumeGlobalAudios; var endFunction = function(){ if(playList.get('selectedIndex') != index) { resumeFunction(caller); } }; this.pauseGlobalAudios(caller); this.executeFunctionWhenChange(playList, index, endFunction, endFunction); },
  "pauseCurrentPlayers": function(onlyPauseCameraIfPanorama){  var players = this.getCurrentPlayers(); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('state') == 'playing') { if(onlyPauseCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.pauseCamera(); } else if(player.get('state') == 'playing') { player.pause(); } } else { players.splice(i, 1); } } return players; },
  "showPopupPanoramaVideoOverlay": function(popupPanoramaOverlay, closeButtonProperties){  var self = this; var showEndFunction = function() { popupPanoramaOverlay.unbind('showEnd', showEndFunction); closeButton.bind('click', hideFunction, this); setCloseButtonPosition(); closeButton.set('visible', true); }; var endFunction = function() { if(!popupPanoramaOverlay.get('loop')) hideFunction(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); popupPanoramaOverlay.set('visible', false); closeButton.set('visible', false); closeButton.unbind('click', hideFunction, self); popupPanoramaOverlay.unbind('end', endFunction, self); popupPanoramaOverlay.unbind('hideEnd', hideFunction, self, true); self.resumePlayers(playersPaused, true); self.resumeGlobalAudios(); }; var setCloseButtonPosition = function() { var right = 10; var top = 10; closeButton.set('right', right); closeButton.set('top', top); }; this.MainViewer.set('toolTipEnabled', false); var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(true); this.pauseGlobalAudios(); popupPanoramaOverlay.bind('end', endFunction, this, true); popupPanoramaOverlay.bind('showEnd', showEndFunction, this, true); popupPanoramaOverlay.bind('hideEnd', hideFunction, this, true); popupPanoramaOverlay.set('visible', true); },
  "setMainMediaByName": function(name){  var items = this.mainPlayList.get('items'); for(var i = 0; i<items.length; ++i){ if(items[i].get('media').get('label') == name) { this.mainPlayList.set('selectedIndex', i); return; } } },
  "getCurrentPlayerWithMedia": function(media){  var playerClass = undefined; var mediaPropertyName = undefined; switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'panorama'; break; case 'Video360': playerClass = 'PanoramaPlayer'; mediaPropertyName = 'video'; break; case 'PhotoAlbum': playerClass = 'PhotoAlbumPlayer'; mediaPropertyName = 'photoAlbum'; break; case 'Map': playerClass = 'MapPlayer'; mediaPropertyName = 'map'; break; case 'Video': playerClass = 'VideoPlayer'; mediaPropertyName = 'video'; break; }; if(playerClass != undefined) { var players = this.getByClassName(playerClass); for(var i = 0; i<players.length; ++i){ var player = players[i]; if(player.get(mediaPropertyName) == media) { return player; } } } else { return undefined; } },
  "setMapLocation": function(panoramaPlayListItem, mapPlayer){  var resetFunction = function(){ panoramaPlayListItem.unbind('stop', resetFunction, this); player.set('mapPlayer', null); }; panoramaPlayListItem.bind('stop', resetFunction, this); var player = panoramaPlayListItem.get('player'); player.set('mapPlayer', mapPlayer); },
  "openLink": function(url, name){  if(url == location.href) { return; } if (name == '_blank' && window && window.process && window.process.versions && window.process.versions['electron']){ if (url.startsWith('/')) { var r = window.location.href.split('/'); r.pop(); url = r.join('/') + url; } var extension = url.split('.').pop().toLowerCase(); if(extension != 'pdf') { var shell = require('electron').shell; shell.openExternal(url); } else { window.open(url, name); } } else { var newWindow = window.open(url, name); newWindow.focus(); } },
  "loadFromCurrentMediaPlayList": function(playList, delta){  var currentIndex = playList.get('selectedIndex'); var totalItems = playList.get('items').length; var newIndex = (currentIndex + delta) % totalItems; while(newIndex < 0){ newIndex = totalItems + newIndex; }; if(currentIndex != newIndex){ playList.set('selectedIndex', newIndex); } },
  "setMainMediaByIndex": function(index){  if(index >= 0 && index < this.mainPlayList.get('items').length){ this.mainPlayList.set('selectedIndex', index); } },
  "showPopupImage": function(image, toggleImage, customWidth, customHeight, showEffect, hideEffect, closeButtonProperties, autoCloseMilliSeconds, audio, stopBackgroundAudio, loadedCallback, hideCallback){  var self = this; var closed = false; var playerClickFunction = function() { zoomImage.unbind('loaded', loadedFunction, self); hideFunction(); }; var clearAutoClose = function(){ zoomImage.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var resizeFunction = function(){ setTimeout(setCloseButtonPosition, 0); }; var loadedFunction = function(){ self.unbind('click', playerClickFunction, self); veil.set('visible', true); setCloseButtonPosition(); closeButton.set('visible', true); zoomImage.unbind('loaded', loadedFunction, this); zoomImage.bind('userInteractionStart', userInteractionStartFunction, this); zoomImage.bind('userInteractionEnd', userInteractionEndFunction, this); zoomImage.bind('resize', resizeFunction, this); timeoutID = setTimeout(timeoutFunction, 200); }; var timeoutFunction = function(){ timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ hideFunction(); }; zoomImage.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } zoomImage.bind('backgroundClick', hideFunction, this); if(toggleImage) { zoomImage.bind('click', toggleFunction, this); zoomImage.set('imageCursor', 'hand'); } closeButton.bind('click', hideFunction, this); if(loadedCallback) loadedCallback(); }; var hideFunction = function() { self.MainViewer.set('toolTipEnabled', true); closed = true; if(timeoutID) clearTimeout(timeoutID); if(autoCloseMilliSeconds) clearAutoClose(); if(hideCallback) hideCallback(); zoomImage.set('visible', false); if(hideEffect && hideEffect.get('duration') > 0){ hideEffect.bind('end', endEffectFunction, this); } else{ zoomImage.set('image', null); } closeButton.set('visible', false); veil.set('visible', false); self.unbind('click', playerClickFunction, self); zoomImage.unbind('backgroundClick', hideFunction, this); zoomImage.unbind('userInteractionStart', userInteractionStartFunction, this); zoomImage.unbind('userInteractionEnd', userInteractionEndFunction, this, true); zoomImage.unbind('resize', resizeFunction, this); if(toggleImage) { zoomImage.unbind('click', toggleFunction, this); zoomImage.set('cursor', 'default'); } closeButton.unbind('click', hideFunction, this); self.resumePlayers(playersPaused, audio == null || stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ self.resumeGlobalAudios(); } self.stopGlobalAudio(audio); } }; var endEffectFunction = function() { zoomImage.set('image', null); hideEffect.unbind('end', endEffectFunction, this); }; var toggleFunction = function() { zoomImage.set('image', isToggleVisible() ? image : toggleImage); }; var isToggleVisible = function() { return zoomImage.get('image') == toggleImage; }; var setCloseButtonPosition = function() { var right = zoomImage.get('actualWidth') - zoomImage.get('imageLeft') - zoomImage.get('imageWidth') + 10; var top = zoomImage.get('imageTop') + 10; if(right < 10) right = 10; if(top < 10) top = 10; closeButton.set('right', right); closeButton.set('top', top); }; var userInteractionStartFunction = function() { if(timeoutUserInteractionID){ clearTimeout(timeoutUserInteractionID); timeoutUserInteractionID = undefined; } else{ closeButton.set('visible', false); } }; var userInteractionEndFunction = function() { if(!closed){ timeoutUserInteractionID = setTimeout(userInteractionTimeoutFunction, 300); } }; var userInteractionTimeoutFunction = function() { timeoutUserInteractionID = undefined; closeButton.set('visible', true); setCloseButtonPosition(); }; this.MainViewer.set('toolTipEnabled', false); var veil = this.veilPopupPanorama; var zoomImage = this.zoomImagePopupPanorama; var closeButton = this.closeButtonPopupPanorama; if(closeButtonProperties){ for(var key in closeButtonProperties){ closeButton.set(key, closeButtonProperties[key]); } } var playersPaused = this.pauseCurrentPlayers(audio == null || !stopBackgroundAudio); if(audio){ if(stopBackgroundAudio){ this.pauseGlobalAudios(); } this.playGlobalAudio(audio); } var timeoutID = undefined; var timeoutUserInteractionID = undefined; zoomImage.bind('loaded', loadedFunction, this); setTimeout(function(){ self.bind('click', playerClickFunction, self, false); }, 0); zoomImage.set('image', image); zoomImage.set('customWidth', customWidth); zoomImage.set('customHeight', customHeight); zoomImage.set('showEffect', showEffect); zoomImage.set('hideEffect', hideEffect); zoomImage.set('visible', true); return zoomImage; },
  "loopAlbum": function(playList, index){  var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var loopFunction = function(){ player.play(); }; this.executeFunctionWhenChange(playList, index, loopFunction); },
  "setEndToItemIndex": function(playList, fromIndex, toIndex){  var endFunction = function(){ if(playList.get('selectedIndex') == fromIndex) playList.set('selectedIndex', toIndex); }; this.executeFunctionWhenChange(playList, fromIndex, endFunction); },
  "isCardboardViewMode": function(){  var players = this.getByClassName('PanoramaPlayer'); return players.length > 0 && players[0].get('viewMode') == 'cardboard'; },
  "resumeGlobalAudios": function(caller, excludeAudios){  if(window.currentGlobalAudiosActionCaller && window.currentGlobalAudiosActionCaller != caller) return; window.currentGlobalAudiosActionCaller = undefined; var audios = window.currentGlobalAudios; if(!audios) return; for(var audio in audios){ var a = audios[audio]; if(excludeAudios == undefined || excludeAudios.indexOf(a) == -1) audios[audio].play(); } },
  "unregisterKey": function(key){  delete window[key]; },
  "getPlayListItems": function(media, player){  var itemClass = (function() { switch(media.get('class')) { case 'Panorama': case 'LivePanorama': case 'HDRPanorama': return 'PanoramaPlayListItem'; case 'Video360': return 'Video360PlayListItem'; case 'PhotoAlbum': return 'PhotoAlbumPlayListItem'; case 'Map': return 'MapPlayListItem'; case 'Video': return 'VideoPlayListItem'; } })(); if (itemClass != undefined) { var items = this.getByClassName(itemClass); for (var i = items.length-1; i>=0; --i) { var item = items[i]; if(item.get('media') != media || (player != undefined && item.get('player') != player)) { items.splice(i, 1); } } return items; } else { return []; } },
  "setComponentVisibility": function(component, visible, applyAt, effect, propertyEffect, ignoreClearTimeout){  this.unregisterKey('visibility_'+component.get('id')); var changeVisibility = function(){ if(effect && propertyEffect){ component.set(propertyEffect, effect); } component.set('visible', visible); if(component.get('class') == 'ViewerArea'){ try{ if(visible) component.restart(); else if(component.get('playbackState') == 'playing') component.pause(); } catch(e){}; } }; var effectTimeoutName = 'effectTimeout_'+component.get('id'); if(!ignoreClearTimeout && window.hasOwnProperty(effectTimeoutName)){ var effectTimeout = window[effectTimeoutName]; if(effectTimeout instanceof Array){ for(var i=0; i<effectTimeout.length; i++){ clearTimeout(effectTimeout[i]) } }else{ clearTimeout(effectTimeout); } delete window[effectTimeoutName]; } else if(visible == component.get('visible') && !ignoreClearTimeout) return; if(applyAt && applyAt > 0){ var effectTimeout = setTimeout(function(){ if(window[effectTimeoutName] instanceof Array) { var arrayTimeoutVal = window[effectTimeoutName]; var index = arrayTimeoutVal.indexOf(effectTimeout); arrayTimeoutVal.splice(index, 1); if(arrayTimeoutVal.length == 0){ delete window[effectTimeoutName]; } }else{ delete window[effectTimeoutName]; } changeVisibility(); }, applyAt); if(window.hasOwnProperty(effectTimeoutName)){ window[effectTimeoutName] = [window[effectTimeoutName], effectTimeout]; }else{ window[effectTimeoutName] = effectTimeout; } } else{ changeVisibility(); } },
  "existsKey": function(key){  return key in window; },
  "stopGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; if(audio){ delete audios[audio.get('id')]; if(Object.keys(audios).length == 0){ window.currentGlobalAudios = undefined; } } } if(audio) audio.stop(); },
  "setCameraSameSpotAsMedia": function(camera, media){  var player = this.getCurrentPlayerWithMedia(media); if(player != undefined) { var position = camera.get('initialPosition'); position.set('yaw', player.get('yaw')); position.set('pitch', player.get('pitch')); position.set('hfov', player.get('hfov')); } },
  "getPanoramaOverlayByName": function(panorama, name){  var frames = panorama.get('frames'); for(var j = 0; j<frames.length; ++j){ var frame = frames[j]; var overlays = frame.get('overlays'); for(var i = 0, count = overlays.length; i<count; ++i){ var overlay = overlays[i]; var data = overlay.get('data'); if(data != undefined && data.label == name){ return overlay; } } } return undefined; },
  "resumePlayers": function(players, onlyResumeCameraIfPanorama){  for(var i = 0; i<players.length; ++i){ var player = players[i]; if(onlyResumeCameraIfPanorama && player.get('class') == 'PanoramaPlayer' && typeof player.get('video') === 'undefined'){ player.resumeCamera(); } else{ player.play(); } } },
  "playGlobalAudio": function(audio, endCallback){  var endFunction = function(){ audio.unbind('end', endFunction, this); this.stopGlobalAudio(audio); if(endCallback) endCallback(); }; audio = this.getGlobalAudio(audio); var audios = window.currentGlobalAudios; if(!audios){ audios = window.currentGlobalAudios = {}; } audios[audio.get('id')] = audio; if(audio.get('state') == 'playing'){ return; } if(!audio.get('loop')){ audio.bind('end', endFunction, this); } audio.play(); },
  "autotriggerAtStart": function(player, callback){  var stateChangeFunction = function(event){ if(event.data.state == 'playing'){ callback(); player.unbind('stateChange', stateChangeFunction, this); } }; player.bind('stateChange', stateChangeFunction, this); },
  "getKey": function(key){  return window[key]; },
  "showWindow": function(w, autoCloseMilliSeconds, containsAudio){  if(w.get('visible') == true){ return; } var closeFunction = function(){ clearAutoClose(); this.resumePlayers(playersPaused, !containsAudio); w.unbind('close', closeFunction, this); }; var clearAutoClose = function(){ w.unbind('click', clearAutoClose, this); if(timeoutID != undefined){ clearTimeout(timeoutID); } }; var timeoutID = undefined; if(autoCloseMilliSeconds){ var autoCloseFunction = function(){ w.hide(); }; w.bind('click', clearAutoClose, this); timeoutID = setTimeout(autoCloseFunction, autoCloseMilliSeconds); } var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); },
  "cloneCamera": function(camera){  var newCamera = this.rootPlayer.createInstance(camera.get('class')); newCamera.set('id', camera.get('id') + '_copy'); newCamera.set('idleSequence', camera.get('initialSequence')); return newCamera; },
  "syncPlaylists": function(playLists){  var changeToMedia = function(media, playListDispatched){ for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(playList != playListDispatched){ var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media){ if(playList.get('selectedIndex') != j){ playList.set('selectedIndex', j); } break; } } } } }; var changeFunction = function(event){ var playListDispatched = event.source; var selectedIndex = playListDispatched.get('selectedIndex'); if(selectedIndex < 0) return; var media = playListDispatched.get('items')[selectedIndex].get('media'); changeToMedia(media, playListDispatched); }; var mapPlayerChangeFunction = function(event){ var panoramaMapLocation = event.source.get('panoramaMapLocation'); if(panoramaMapLocation){ var map = panoramaMapLocation.get('map'); changeToMedia(map); } }; for(var i = 0, count = playLists.length; i<count; ++i){ playLists[i].bind('change', changeFunction, this); } var mapPlayers = this.getByClassName('MapPlayer'); for(var i = 0, count = mapPlayers.length; i<count; ++i){ mapPlayers[i].bind('panoramaMapLocation_change', mapPlayerChangeFunction, this); } },
  "shareTwitter": function(url){  window.open('https://twitter.com/intent/tweet?source=webclient&url=' + url, '_blank'); },
  "changePlayListWithSameSpot": function(playList, newIndex){  var currentIndex = playList.get('selectedIndex'); if (currentIndex >= 0 && newIndex >= 0 && currentIndex != newIndex) { var currentItem = playList.get('items')[currentIndex]; var newItem = playList.get('items')[newIndex]; var currentPlayer = currentItem.get('player'); var newPlayer = newItem.get('player'); if ((currentPlayer.get('class') == 'PanoramaPlayer' || currentPlayer.get('class') == 'Video360Player') && (newPlayer.get('class') == 'PanoramaPlayer' || newPlayer.get('class') == 'Video360Player')) { var newCamera = this.cloneCamera(newItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, currentItem.get('media')); this.startPanoramaWithCamera(newItem.get('media'), newCamera); } } },
  "updateVideoCues": function(playList, index){  var playListItem = playList.get('items')[index]; var video = playListItem.get('media'); if(video.get('cues').length == 0) return; var player = playListItem.get('player'); var cues = []; var changeFunction = function(){ if(playList.get('selectedIndex') != index){ video.unbind('cueChange', cueChangeFunction, this); playList.unbind('change', changeFunction, this); } }; var cueChangeFunction = function(event){ var activeCues = event.data.activeCues; for(var i = 0, count = cues.length; i<count; ++i){ var cue = cues[i]; if(activeCues.indexOf(cue) == -1 && (cue.get('startTime') > player.get('currentTime') || cue.get('endTime') < player.get('currentTime')+0.5)){ cue.trigger('end'); } } cues = activeCues; }; video.bind('cueChange', cueChangeFunction, this); playList.bind('change', changeFunction, this); },
  "startPanoramaWithCamera": function(media, camera){  if(window.currentPanoramasWithCameraChanged != undefined && window.currentPanoramasWithCameraChanged.indexOf(media) != -1){ return; } var playLists = this.getByClassName('PlayList'); if(playLists.length == 0) return; var restoreItems = []; for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ var item = items[j]; if(item.get('media') == media && (item.get('class') == 'PanoramaPlayListItem' || item.get('class') == 'Video360PlayListItem')){ restoreItems.push({camera: item.get('camera'), item: item}); item.set('camera', camera); } } } if(restoreItems.length > 0) { if(window.currentPanoramasWithCameraChanged == undefined) { window.currentPanoramasWithCameraChanged = [media]; } else { window.currentPanoramasWithCameraChanged.push(media); } var restoreCameraOnStop = function(){ var index = window.currentPanoramasWithCameraChanged.indexOf(media); if(index != -1) { window.currentPanoramasWithCameraChanged.splice(index, 1); } for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.set('camera', restoreItems[i].camera); restoreItems[i].item.unbind('stop', restoreCameraOnStop, this); } }; for (var i = 0; i < restoreItems.length; i++) { restoreItems[i].item.bind('stop', restoreCameraOnStop, this); } } },
  "getMediaByName": function(name){  var list = this.getByClassName('Media'); for(var i = 0, count = list.length; i<count; ++i){ var media = list[i]; if((media.get('class') == 'Audio' && media.get('data').label == name) || media.get('label') == name){ return media; } } return undefined; },
  "executeFunctionWhenChange": function(playList, index, endFunction, changeFunction){  var self = this; var endObject = undefined; var changePlayListFunction = function(event){ if(event.data.previousSelectedIndex == index){ if(changeFunction) changeFunction(); if(endFunction && endObject) endObject.unbind('end', endFunction, self); playList.unbind('change', changePlayListFunction, self); } }; if(endFunction){ var playListItem = playList.get('items')[index]; var playListItemClass = playListItem.get('class'); if(playListItemClass == 'PanoramaPlayListItem'){ var camera = playListItem.get('camera'); endObject = camera.get('initialSequence'); } else{ endObject = playListItem.get('media'); } if(endObject){ endObject.bind('end', endFunction, this); } } playList.bind('change', changePlayListFunction, this); },
  "getActivePlayerWithViewer": function(viewerArea){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); players = players.concat(this.getByClassName('MapPlayer')); var i = players.length; while(i-- > 0){ var player = players[i]; if(player.get('viewerArea') == viewerArea) { var playerClass = player.get('class'); if(playerClass == 'PanoramaPlayer' && (player.get('panorama') != undefined || player.get('video') != undefined)) return player; else if((playerClass == 'VideoPlayer' || playerClass == 'Video360Player') && player.get('video') != undefined) return player; else if(playerClass == 'PhotoAlbumPlayer' && player.get('photoAlbum') != undefined) return player; else if(playerClass == 'MapPlayer' && player.get('map') != undefined) return player; } } return undefined; },
  "shareGoogle": function(url){  window.open('https://plus.google.com/share?url=' + url, '_blank'); },
  "shareFacebook": function(url){  window.open('https://www.facebook.com/sharer/sharer.php?u=' + url, '_blank'); },
  "fixTogglePlayPauseButton": function(player){  var state = player.get('state'); var button = player.get('buttonPlayPause'); if(typeof button !== 'undefined' && player.get('state') == 'playing'){ button.set('pressed', true); } },
  "setStartTimeVideo": function(media, time){  var items = this.getPlayListItems(media); var startTimeBackup = []; var restoreStartTimeFunc = function() { for(var i = 0; i<items.length; ++i){ var item = items[i]; item.set('startTime', startTimeBackup[i]); item.unbind('stop', restoreStartTimeFunc, this); } }; for(var i = 0; i<items.length; ++i) { var item = items[i]; startTimeBackup.push(item.get('startTime')); item.set('startTime', time); item.bind('stop', restoreStartTimeFunc, this); } },
  "setStartTimeVideoSync": function(media, player){  this.setStartTimeVideo(media, player.get('currentTime')); },
  "getGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios != undefined && audio.get('id') in audios){ audio = audios[audio.get('id')]; } return audio; },
  "setPanoramaCameraWithSpot": function(playListItem, yaw, pitch){  var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); var initialPosition = newCamera.get('initialPosition'); initialPosition.set('yaw', yaw); initialPosition.set('pitch', pitch); this.startPanoramaWithCamera(panorama, newCamera); },
  "setPanoramaCameraWithCurrentSpot": function(playListItem){  var currentPlayer = this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer == undefined){ return; } var playerClass = currentPlayer.get('class'); if(playerClass != 'PanoramaPlayer' && playerClass != 'Video360Player'){ return; } var fromMedia = currentPlayer.get('panorama'); if(fromMedia == undefined) { fromMedia = currentPlayer.get('video'); } var panorama = playListItem.get('media'); var newCamera = this.cloneCamera(playListItem.get('camera')); this.setCameraSameSpotAsMedia(newCamera, fromMedia); this.startPanoramaWithCamera(panorama, newCamera); },
  "getCurrentPlayers": function(){  var players = this.getByClassName('PanoramaPlayer'); players = players.concat(this.getByClassName('VideoPlayer')); players = players.concat(this.getByClassName('Video360Player')); players = players.concat(this.getByClassName('PhotoAlbumPlayer')); return players; },
  "changeBackgroundWhilePlay": function(playList, index, color){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ playList.unbind('change', changeFunction, this); if((color == viewerArea.get('backgroundColor')) && (colorRatios == viewerArea.get('backgroundColorRatios'))){ viewerArea.set('backgroundColor', backgroundColorBackup); viewerArea.set('backgroundColorRatios', backgroundColorRatiosBackup); } } }; var playListItem = playList.get('items')[index]; var player = playListItem.get('player'); var viewerArea = player.get('viewerArea'); var backgroundColorBackup = viewerArea.get('backgroundColor'); var backgroundColorRatiosBackup = viewerArea.get('backgroundColorRatios'); var colorRatios = [0]; if((color != backgroundColorBackup) || (colorRatios != backgroundColorRatiosBackup)){ viewerArea.set('backgroundColor', color); viewerArea.set('backgroundColorRatios', colorRatios); playList.bind('change', changeFunction, this); } },
  "getPlayListWithMedia": function(media, onlySelected){  var playLists = this.getByClassName('PlayList'); for(var i = 0, count = playLists.length; i<count; ++i){ var playList = playLists[i]; if(onlySelected && playList.get('selectedIndex') == -1) continue; var items = playList.get('items'); for(var j = 0, countJ = items.length; j<countJ; ++j){ if(items[j].get('media') == media) return playList; } } return undefined; },
  "playGlobalAudioWhilePlay": function(playList, index, audio, endCallback){  var changeFunction = function(event){ if(event.data.previousSelectedIndex == index){ this.stopGlobalAudio(audio); if(isPanorama) { var media = playListItem.get('media'); var audios = media.get('audios'); audios.splice(audios.indexOf(audio), 1); media.set('audios', audios); } playList.unbind('change', changeFunction, this); if(endCallback) endCallback(); } }; var audios = window.currentGlobalAudios; if(audios && audio.get('id') in audios){ audio = audios[audio.get('id')]; if(audio.get('state') != 'playing'){ audio.play(); } return; } playList.bind('change', changeFunction, this); var playListItem = playList.get('items')[index]; var isPanorama = playListItem.get('class') == 'PanoramaPlayListItem'; if(isPanorama) { var media = playListItem.get('media'); var audios = (media.get('audios') || []).slice(); if(audio.get('class') == 'MediaAudio') { var panoramaAudio = this.rootPlayer.createInstance('PanoramaAudio'); panoramaAudio.set('autoplay', false); panoramaAudio.set('audio', audio.get('audio')); panoramaAudio.set('loop', audio.get('loop')); panoramaAudio.set('id', audio.get('id')); audio = panoramaAudio; } audios.push(audio); media.set('audios', audios); } this.playGlobalAudio(audio, endCallback); },
  "setMediaBehaviour": function(playList, index, mediaDispatcher){  var self = this; var stateChangeFunction = function(event){ if(event.data.state == 'stopped'){ dispose(true); } }; var changeFunction = function(){ var index = playListDispatcher.get('selectedIndex'); if(index != -1){ indexDispatcher = index; dispose(false); } }; var disposeCallback = function(){ dispose(false); }; var dispose = function(forceDispose){ if(!playListDispatcher) return; var media = item.get('media'); if((media.get('class') == 'Video360' || media.get('class') == 'Video') && media.get('loop') == true && !forceDispose) return; playList.set('selectedIndex', -1); if(panoramaSequence && panoramaSequenceIndex != -1){ if(panoramaSequence) { if(panoramaSequenceIndex > 0 && panoramaSequence.get('movements')[panoramaSequenceIndex-1].get('class') == 'TargetPanoramaCameraMovement'){ var initialPosition = camera.get('initialPosition'); var oldYaw = initialPosition.get('yaw'); var oldPitch = initialPosition.get('pitch'); var oldHfov = initialPosition.get('hfov'); var previousMovement = panoramaSequence.get('movements')[panoramaSequenceIndex-1]; initialPosition.set('yaw', previousMovement.get('targetYaw')); initialPosition.set('pitch', previousMovement.get('targetPitch')); initialPosition.set('hfov', previousMovement.get('targetHfov')); var restoreInitialPositionFunction = function(event){ initialPosition.set('yaw', oldYaw); initialPosition.set('pitch', oldPitch); initialPosition.set('hfov', oldHfov); itemDispatcher.unbind('end', restoreInitialPositionFunction, self); }; itemDispatcher.bind('end', restoreInitialPositionFunction, self); } panoramaSequence.set('movementIndex', panoramaSequenceIndex); } } playListDispatcher.set('selectedIndex', indexDispatcher); if(player){ player.unbind('stateChange', stateChangeFunction, self); for(var i = 0; i<buttons.length; ++i) { buttons[i].unbind('click', disposeCallback, self); } } if(sameViewerArea){ if(playList != playListDispatcher) playListDispatcher.unbind('change', changeFunction, self); } else{ viewerArea.set('visible', false); } playListDispatcher = undefined; }; var mediaDispatcherByParam = mediaDispatcher != undefined; if(!mediaDispatcher){ var currentIndex = playList.get('selectedIndex'); var currentPlayer = (currentIndex != -1) ? playList.get('items')[playList.get('selectedIndex')].get('player') : this.getActivePlayerWithViewer(this.MainViewer); if(currentPlayer) { var playerClass = currentPlayer.get('class'); if(playerClass == 'PanoramaPlayer') { mediaDispatcher = currentPlayer.get('panorama'); if(mediaDispatcher == undefined) medisDispatcher = currentPlayer.get('video'); } else if(playerClass == 'VideoPlayer' || playerClass == 'Video360Player') mediaDispatcher = currentPlayer.get('video'); else if(playerClass == 'PhotoAlbumPlayer') mediaDispatcher = currentPlayer.get('photoAlbum'); else if(playerClass == 'MapPlayer') mediaDispatcher = currentPlayer.get('map'); } } var playListDispatcher = mediaDispatcher ? this.getPlayListWithMedia(mediaDispatcher, true) : undefined; if(!playListDispatcher){ playList.set('selectedIndex', index); return; } var indexDispatcher = playListDispatcher.get('selectedIndex'); if(playList.get('selectedIndex') == index || indexDispatcher == -1){ return; } var item = playList.get('items')[index]; var itemDispatcher = playListDispatcher.get('items')[indexDispatcher]; var viewerArea = item.get('player').get('viewerArea'); var sameViewerArea = viewerArea == itemDispatcher.get('player').get('viewerArea'); if(sameViewerArea){ if(playList != playListDispatcher){ playListDispatcher.set('selectedIndex', -1); playListDispatcher.bind('change', changeFunction, this); } } else{ viewerArea.set('visible', true); } var panoramaSequenceIndex = -1; var panoramaSequence = undefined; var camera = itemDispatcher.get('camera'); if(camera){ panoramaSequence = camera.get('initialSequence'); if(panoramaSequence) { panoramaSequenceIndex = panoramaSequence.get('movementIndex'); } } playList.set('selectedIndex', index); var player = undefined; var buttons = []; if(item.get('player') != itemDispatcher.get('player') || !mediaDispatcherByParam){ player = item.get('player'); if(player.get('class') == 'PanoramaPlayer' && item.get('media').get('class') != 'Video360') { var addButtons = function(property){ var value = player.get(property); if(Array.isArray(value)) buttons = buttons.concat(value); else buttons.push(value); }; addButtons('buttonStop'); for(var i = 0; i<buttons.length; ++i) { buttons[i].bind('click', disposeCallback, this); } } else { setTimeout(function(){player.bind('stateChange', stateChangeFunction, self)}, 100); } } this.executeFunctionWhenChange(playList, index, disposeCallback); },
  "visibleComponentsIfPlayerFlagEnabled": function(components, playerFlag){  var enabled = this.get(playerFlag); for(var i in components){ components[i].set('visible', enabled); } },
  "registerKey": function(key, value){  window[key] = value; },
  "playAudioList": function(audios){  if(audios.length == 0) return; var currentAudioCount = -1; var currentAudio; var playGlobalAudioFunction = this.playGlobalAudio; var playNext = function(){ if(++currentAudioCount >= audios.length) currentAudioCount = 0; currentAudio = audios[currentAudioCount]; playGlobalAudioFunction(currentAudio, playNext); }; playNext(); },
  "getComponentByName": function(name){  var list = this.getByClassName('UIComponent'); for(var i = 0, count = list.length; i<count; ++i){ var component = list[i]; var data = component.get('data'); if(data != undefined && data.name == name){ return component; } } return undefined; },
  "pauseGlobalAudios": function(caller, excludeAudios){  var audios = window.currentGlobalAudios; window.currentGlobalAudiosActionCaller = caller; if(!audios) return; for(var audio in audios){ var a = audios[audio]; if(a.get('state') == 'playing' && (excludeAudios == undefined || excludeAudios.indexOf(a) == -1)) a.pause(); } },
  "showComponentsWhileMouseOver": function(parentComponent, components, durationVisibleWhileOut){  var setVisibility = function(visible){ for(var i = 0, length = components.length; i<length; i++){ var component = components[i]; if(component.get('class') == 'HTMLText' && (component.get('html') == '' || component.get('html') == undefined)) { continue; } component.set('visible', visible); } }; if (this.rootPlayer.get('touchEnabled') == true){ setVisibility(true); } else { var timeoutID = -1; var rollOverFunction = function(){ setVisibility(true); if(timeoutID >= 0) clearTimeout(timeoutID); parentComponent.unbind('rollOver', rollOverFunction, this); parentComponent.bind('rollOut', rollOutFunction, this); }; var rollOutFunction = function(){ var timeoutFunction = function(){ setVisibility(false); parentComponent.unbind('rollOver', rollOverFunction, this); }; parentComponent.unbind('rollOut', rollOutFunction, this); parentComponent.bind('rollOver', rollOverFunction, this); timeoutID = setTimeout(timeoutFunction, durationVisibleWhileOut); }; parentComponent.bind('rollOver', rollOverFunction, this); } },
  "pauseGlobalAudio": function(audio){  var audios = window.currentGlobalAudios; if(audios){ audio = audios[audio.get('id')]; } if(audio.get('state') == 'playing') audio.pause(); },
  "showPopupMedia": function(w, media, playList, popupMaxWidth, popupMaxHeight, autoCloseWhenFinished, containsAudio){  var self = this; var closeFunction = function(){ self.MainViewer.set('toolTipEnabled', true); this.resumePlayers(playersPaused, !containsAudio); if(isVideo) { this.unbind('resize', resizeFunction, this); } w.unbind('close', closeFunction, this); }; var endFunction = function(){ w.hide(); }; var resizeFunction = function(){ var parentWidth = self.get('actualWidth'); var parentHeight = self.get('actualHeight'); var mediaWidth = media.get('width'); var mediaHeight = media.get('height'); var popupMaxWidthNumber = parseFloat(popupMaxWidth) / 100; var popupMaxHeightNumber = parseFloat(popupMaxHeight) / 100; var windowWidth = popupMaxWidthNumber * parentWidth; var windowHeight = popupMaxHeightNumber * parentHeight; var footerHeight = w.get('footerHeight'); var headerHeight = w.get('headerHeight'); if(!headerHeight) { var closeButtonHeight = w.get('closeButtonIconHeight') + w.get('closeButtonPaddingTop') + w.get('closeButtonPaddingBottom'); var titleHeight = w.get('titleFontSize') + w.get('titlePaddingTop') + w.get('titlePaddingBottom'); headerHeight = closeButtonHeight > titleHeight ? closeButtonHeight : titleHeight; headerHeight += w.get('headerPaddingTop') + w.get('headerPaddingBottom'); } if(!footerHeight) { footerHeight = 0; } var contentWindowWidth = windowWidth - w.get('bodyPaddingLeft') - w.get('bodyPaddingRight') - w.get('paddingLeft') - w.get('paddingRight'); var contentWindowHeight = windowHeight - headerHeight - footerHeight - w.get('bodyPaddingTop') - w.get('bodyPaddingBottom') - w.get('paddingTop') - w.get('paddingBottom'); var parentAspectRatio = contentWindowWidth / contentWindowHeight; var mediaAspectRatio = mediaWidth / mediaHeight; if(parentAspectRatio > mediaAspectRatio) { windowWidth = contentWindowHeight * mediaAspectRatio + w.get('bodyPaddingLeft') + w.get('bodyPaddingRight') + w.get('paddingLeft') + w.get('paddingRight'); } else { windowHeight = contentWindowWidth / mediaAspectRatio + headerHeight + footerHeight + w.get('bodyPaddingTop') + w.get('bodyPaddingBottom') + w.get('paddingTop') + w.get('paddingBottom'); } if(windowWidth > parentWidth * popupMaxWidthNumber) { windowWidth = parentWidth * popupMaxWidthNumber; } if(windowHeight > parentHeight * popupMaxHeightNumber) { windowHeight = parentHeight * popupMaxHeightNumber; } w.set('width', windowWidth); w.set('height', windowHeight); w.set('x', (parentWidth - w.get('actualWidth')) * 0.5); w.set('y', (parentHeight - w.get('actualHeight')) * 0.5); }; if(autoCloseWhenFinished){ this.executeFunctionWhenChange(playList, 0, endFunction); } var isVideo = media.get('class') == 'Video'; if(isVideo){ this.bind('resize', resizeFunction, this); resizeFunction(); } else { w.set('width', popupMaxWidth); w.set('height', popupMaxHeight); } this.MainViewer.set('toolTipEnabled', false); var playersPaused = this.pauseCurrentPlayers(!containsAudio); w.bind('close', closeFunction, this); w.show(this, true); }
 },
 "layout": "absolute",
 "scrollBarWidth": 10,
 "creationPolicy": "delayed",
 "id": "rootPlayer",
 "data": {
  "name": "Player441"
 },
 "horizontalAlign": "left",
 "paddingBottom": 0,
 "scrollBarOpacity": 0.5,
 "backgroundPreloadEnabled": true,
 "borderSize": 0,
 "contentOpaque": false,
 "shadow": false
})