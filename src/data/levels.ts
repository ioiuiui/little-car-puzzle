import type { Level } from "../types/game";

export const levels: Level[] = [
  {
    "id": "level-1",
    "topic": "count",
    "animationType": "measure",
    "title": "長度與測量 (修復羊群鐵軌)",
    "prompt": "鐵軌斷掉了，空隙長度是 7 公尺。場邊有兩塊鐵軌碎片，一塊是 2 公尺，另一塊是 5 公尺。哪一塊夠長？",
    "hint": "提示：想想關鍵字「7」。",
    "narratorHint": "鐵軌斷掉了，空隙長度是 7 公尺。場邊有兩塊鐵軌碎片，一塊是 2 公尺，另一塊是 5 公尺。哪一塊夠長？ 請選 7。",
    "options": [
      {
        "id": "a",
        "label": "2",
        "visual": {
          "kind": "number",
          "value": "2"
        }
      },
      {
        "id": "b",
        "label": "7",
        "visual": {
          "kind": "number",
          "value": "7"
        }
      },
      {
        "id": "c",
        "label": "5",
        "visual": {
          "kind": "number",
          "value": "5"
        }
      }
    ],
    "correctOptionId": "b"
  },
  {
    "id": "level-2",
    "topic": "count",
    "animationType": "count",
    "title": "數量統計與加法 (障礙物掃除)",
    "prompt": "路上出現了 3 顆大橘子，隨後又掉下 1 顆，總共有幾顆？",
    "hint": "提示：想想關鍵字「4」。",
    "narratorHint": "路上出現了 3 顆大橘子，隨後又掉下 1 顆，總共有幾顆？ 請選 4。",
    "options": [
      {
        "id": "a",
        "label": "3",
        "visual": {
          "kind": "count",
          "value": "3"
        }
      },
      {
        "id": "b",
        "label": "4",
        "visual": {
          "kind": "count",
          "value": "4"
        }
      },
      {
        "id": "c",
        "label": "5",
        "visual": {
          "kind": "count",
          "value": "5"
        }
      }
    ],
    "correctOptionId": "b"
  },
  {
    "id": "level-3",
    "topic": "count",
    "animationType": "sequence",
    "title": "邏輯順序 (製作披薩)",
    "prompt": "庫瑟（Crusher）做的披薩一團亂，請幫他排出正確的製作順序：添加醬料、拉開麵團、撒上起司。",
    "hint": "提示：想想關鍵字「拉開麵團」。",
    "narratorHint": "庫瑟（Crusher）做的披薩一團亂，請幫他排出正確的製作順序：添加醬料、拉開麵團、撒上起司。 請選 拉開麵團。",
    "sequenceSteps": [
      "拉開麵團",
      "添加醬料",
      "撒上起司"
    ],
    "options": [
      {
        "id": "a",
        "label": "撒上起司"
      },
      {
        "id": "b",
        "label": "拉開麵團"
      },
      {
        "id": "c",
        "label": "添加醬料"
      }
    ],
    "correctOptionId": "b"
  },
  {
    "id": "level-4",
    "topic": "shape",
    "animationType": "shape",
    "title": "幾何概念：全等 (修復糖果飛機)",
    "prompt": "飛機上有洞，小鳥們帶來了不同形狀的糖果。哪一塊糖果與洞孔「全等」（Congruent，即形狀和大小都完全相同）？",
    "hint": "提示：想想關鍵字「圓形」。",
    "narratorHint": "飛機上有洞，小鳥們帶來了不同形狀的糖果。哪一塊糖果與洞孔「全等」（Congruent，即形狀和大小都完全相同）？ 請選 圓形。",
    "options": [
      {
        "id": "a",
        "label": "正方形",
        "visual": {
          "kind": "shape",
          "value": "■"
        }
      },
      {
        "id": "b",
        "label": "三角形",
        "visual": {
          "kind": "shape",
          "value": "▲"
        }
      },
      {
        "id": "c",
        "label": "圓形",
        "visual": {
          "kind": "shape",
          "value": "●"
        }
      }
    ],
    "correctOptionId": "c"
  },
  {
    "id": "level-5",
    "topic": "count",
    "animationType": "measure",
    "title": "觀察與計數 (製作大泡泡)",
    "prompt": "為了承載車輛，需要製作一個直徑（Diameter）為 10 的超級大泡泡。",
    "hint": "提示：想想關鍵字「10」。",
    "narratorHint": "為了承載車輛，需要製作一個直徑（Diameter）為 10 的超級大泡泡。 請選 10。",
    "options": [
      {
        "id": "a",
        "label": "11",
        "visual": {
          "kind": "number",
          "value": "11"
        }
      },
      {
        "id": "b",
        "label": "10",
        "visual": {
          "kind": "number",
          "value": "10"
        }
      },
      {
        "id": "c",
        "label": "9",
        "visual": {
          "kind": "number",
          "value": "9"
        }
      }
    ],
    "correctOptionId": "b"
  },
  {
    "id": "level-6",
    "topic": "count",
    "animationType": "force",
    "title": "數的大小比較 (增加衝擊力)",
    "prompt": "第一次： 2 還是 6？",
    "hint": "提示：想想關鍵字「6」。",
    "narratorHint": "第一次： 2 還是 6？ 請選 6。",
    "options": [
      {
        "id": "a",
        "label": "5",
        "visual": {
          "kind": "number",
          "value": "5"
        }
      },
      {
        "id": "b",
        "label": "6",
        "visual": {
          "kind": "number",
          "value": "6"
        }
      },
      {
        "id": "c",
        "label": "7",
        "visual": {
          "kind": "number",
          "value": "7"
        }
      }
    ],
    "correctOptionId": "b"
  },
  {
    "id": "level-7",
    "topic": "count",
    "animationType": "story",
    "title": "科學概念：電中性與電荷 (躲避雷雨雲)",
    "prompt": "雷電是由雲層中的水滴碰撞產生「電荷」（Electric charge）引起的。畫面上會出現兩朵雲，請找出哪一朵雲裡面含有電荷，並避開它。",
    "hint": "提示：想想關鍵字「透過觀察雲層內部的發光符號來判斷哪一朵是雷雨雲」。",
    "narratorHint": "雷電是由雲層中的水滴碰撞產生「電荷」（Electric charge）引起的。畫面上會出現兩朵雲，請找出哪一朵雲裡面含有電荷，並避開它。 請選 透過觀察雲層內部的發光符號來判斷哪一朵是雷雨雲。",
    "options": [
      {
        "id": "a",
        "label": "透過觀察雲層內部的發光符號來判斷哪一朵是雷雨雲"
      },
      {
        "id": "b",
        "label": "輪胎"
      },
      {
        "id": "c",
        "label": "引擎"
      }
    ],
    "correctOptionId": "a"
  },
  {
    "id": "level-8",
    "topic": "size",
    "animationType": "force",
    "title": "科學概念：離心力 (逃離巨蛇)",
    "prompt": "巨蛇將大家圍困在圓圈內，該如何逃脫？",
    "hint": "提示：想想關鍵字「力」。",
    "narratorHint": "巨蛇將大家圍困在圓圈內，該如何逃脫？ 請選 力。",
    "options": [
      {
        "id": "a",
        "label": "大",
        "visual": {
          "kind": "size",
          "value": "large"
        }
      },
      {
        "id": "b",
        "label": "小",
        "visual": {
          "kind": "size",
          "value": "small"
        }
      }
    ],
    "correctOptionId": "a"
  },
  {
    "id": "level-9",
    "topic": "count",
    "animationType": "measure",
    "title": "估算 (清理巨型塔可餅)",
    "prompt": "第一波：4 還是 8？",
    "hint": "提示：想想關鍵字「4」。",
    "narratorHint": "第一波：4 還是 8？ 請選 4。",
    "options": [
      {
        "id": "a",
        "label": "3",
        "visual": {
          "kind": "number",
          "value": "3"
        }
      },
      {
        "id": "b",
        "label": "4",
        "visual": {
          "kind": "number",
          "value": "4"
        }
      },
      {
        "id": "c",
        "label": "5",
        "visual": {
          "kind": "number",
          "value": "5"
        }
      }
    ],
    "correctOptionId": "b"
  },
  {
    "id": "level-10",
    "topic": "count",
    "animationType": "force",
    "title": "浮力與沉浮 (躲避鯊魚花)",
    "prompt": "在水下隧道冒險時，需要控制潛水艇前進的方向來避開障礙：",
    "hint": "提示：想想關鍵字「問題」。",
    "narratorHint": "在水下隧道冒險時，需要控制潛水艇前進的方向來避開障礙： 請選 問題。",
    "options": [
      {
        "id": "a",
        "label": "速度"
      },
      {
        "id": "b",
        "label": "問題"
      },
      {
        "id": "c",
        "label": "重量"
      }
    ],
    "correctOptionId": "b"
  },
  {
    "id": "level-11",
    "topic": "count",
    "animationType": "force",
    "title": "科學概念：動量 (破冰救人)",
    "prompt": "飆速變身為破冰船，需要透過加速來獲得「動量」（Momentum）以撞碎冰牆。",
    "hint": "提示：想想關鍵字「邀請觀眾一起數數來幫忙加速」。",
    "narratorHint": "飆速變身為破冰船，需要透過加速來獲得「動量」（Momentum）以撞碎冰牆。 請選 邀請觀眾一起數數來幫忙加速。",
    "options": [
      {
        "id": "a",
        "label": "重量"
      },
      {
        "id": "b",
        "label": "速度"
      },
      {
        "id": "c",
        "label": "邀請觀眾一起數數來幫忙加速"
      }
    ],
    "correctOptionId": "c"
  },
  {
    "id": "level-12",
    "topic": "count",
    "animationType": "measure",
    "title": "體積與容量 (選擇水箱滅火)",
    "prompt": "橋上著火了，需要選出水量最多的水箱。請比較三個水箱的「體積」（Volume）：",
    "hint": "提示：想想關鍵字「100」。",
    "narratorHint": "橋上著火了，需要選出水量最多的水箱。請比較三個水箱的「體積」（Volume）： 請選 100。",
    "options": [
      {
        "id": "a",
        "label": "101",
        "visual": {
          "kind": "number",
          "value": "101"
        }
      },
      {
        "id": "b",
        "label": "99",
        "visual": {
          "kind": "number",
          "value": "99"
        }
      },
      {
        "id": "c",
        "label": "100",
        "visual": {
          "kind": "number",
          "value": "100"
        }
      }
    ],
    "correctOptionId": "c"
  },
  {
    "id": "level-13",
    "topic": "count",
    "animationType": "count",
    "title": "零件辨識與功能（活塞）",
    "prompt": "蓋比（Gabby）檢查星拉的引擎時提到，正常的引擎應該有幾個「活塞」（Pistons）？",
    "hint": "提示：想想關鍵字「6」。",
    "narratorHint": "蓋比（Gabby）檢查星拉的引擎時提到，正常的引擎應該有幾個「活塞」（Pistons）？ 請選 6。",
    "options": [
      {
        "id": "a",
        "label": "5",
        "visual": {
          "kind": "count",
          "value": "5"
        }
      },
      {
        "id": "b",
        "label": "7",
        "visual": {
          "kind": "count",
          "value": "7"
        }
      },
      {
        "id": "c",
        "label": "6",
        "visual": {
          "kind": "count",
          "value": "6"
        }
      }
    ],
    "correctOptionId": "c"
  },
  {
    "id": "level-14",
    "topic": "size",
    "animationType": "force",
    "title": "物理概念：力（Force）與移動",
    "prompt": "飆速被大箱子擋住去路，為了移動它，需要使用什麼？",
    "hint": "提示：想想關鍵字「力」。",
    "narratorHint": "飆速被大箱子擋住去路，為了移動它，需要使用什麼？ 請選 力。",
    "options": [
      {
        "id": "a",
        "label": "大",
        "visual": {
          "kind": "size",
          "value": "large"
        }
      },
      {
        "id": "b",
        "label": "小",
        "visual": {
          "kind": "size",
          "value": "small"
        }
      }
    ],
    "correctOptionId": "a"
  },
  {
    "id": "level-15",
    "topic": "size",
    "animationType": "force",
    "title": "科學觀察與測試：摩擦力與表面",
    "prompt": "為了阻止大腳機器人（Bigfoot Robot），飆速測試了不同的方案。哪種路面會讓大腳機器人滑倒？",
    "hint": "提示：想想關鍵字「潮濕的路面」。",
    "narratorHint": "為了阻止大腳機器人（Bigfoot Robot），飆速測試了不同的方案。哪種路面會讓大腳機器人滑倒？ 請選 潮濕的路面。",
    "options": [
      {
        "id": "a",
        "label": "大",
        "visual": {
          "kind": "size",
          "value": "large"
        }
      },
      {
        "id": "b",
        "label": "小",
        "visual": {
          "kind": "size",
          "value": "small"
        }
      }
    ],
    "correctOptionId": "a"
  },
  {
    "id": "level-16",
    "topic": "count",
    "animationType": "sequence",
    "title": "零件拼裝（起重機）",
    "prompt": "為了擊退庫瑟發射的鳳梨，飆速需要變身為起重機。請幫忙唸出組裝起重機所需的部件：",
    "hint": "提示：想想關鍵字「支撐架（Outriggers）」。",
    "narratorHint": "為了擊退庫瑟發射的鳳梨，飆速需要變身為起重機。請幫忙唸出組裝起重機所需的部件： 請選 支撐架（Outriggers）。",
    "options": [
      {
        "id": "a",
        "label": "先做第二步"
      },
      {
        "id": "b",
        "label": "支撐架（Outriggers）"
      },
      {
        "id": "c",
        "label": "先做第三步"
      }
    ],
    "correctOptionId": "b"
  },
  {
    "id": "level-17",
    "topic": "size",
    "animationType": "story",
    "title": "觀察與辨識（找回活塞）",
    "prompt": "庫瑟在泥坑裡找到了一堆東西，請幫他辨識哪個才是「長長亮亮的金屬活塞」？",
    "hint": "提示：想想關鍵字「活塞」。",
    "narratorHint": "庫瑟在泥坑裡找到了一堆東西，請幫他辨識哪個才是「長長亮亮的金屬活塞」？ 請選 活塞。",
    "options": [
      {
        "id": "a",
        "label": "大",
        "visual": {
          "kind": "size",
          "value": "large"
        }
      },
      {
        "id": "b",
        "label": "小",
        "visual": {
          "kind": "size",
          "value": "small"
        }
      }
    ],
    "correctOptionId": "a"
  },
  {
    "id": "level-18",
    "topic": "count",
    "animationType": "force",
    "title": "數學比較：力的強弱",
    "prompt": "誰贏？",
    "hint": "提示：想想關鍵字「5」。",
    "narratorHint": "誰贏？ 請選 5。",
    "options": [
      {
        "id": "a",
        "label": "6",
        "visual": {
          "kind": "number",
          "value": "6"
        }
      },
      {
        "id": "b",
        "label": "5",
        "visual": {
          "kind": "number",
          "value": "5"
        }
      },
      {
        "id": "c",
        "label": "4",
        "visual": {
          "kind": "number",
          "value": "4"
        }
      }
    ],
    "correctOptionId": "b"
  },
  {
    "id": "level-19",
    "topic": "count",
    "animationType": "force",
    "title": "輪胎功能與變換 (STEM：工程與技術)",
    "prompt": "當遇到不同障礙時，飆速需要切換不同的「動力輪胎」（Power Tires），請辨識它們的功能：",
    "hint": "提示：想想關鍵字「力」。",
    "narratorHint": "當遇到不同障礙時，飆速需要切換不同的「動力輪胎」（Power Tires），請辨識它們的功能： 請選 力。",
    "options": [
      {
        "id": "a",
        "label": "力"
      },
      {
        "id": "b",
        "label": "速度"
      },
      {
        "id": "c",
        "label": "重量"
      }
    ],
    "correctOptionId": "a"
  },
  {
    "id": "level-20",
    "topic": "shape",
    "animationType": "shape",
    "title": "幾何與形狀辨識 (STEM：數學)",
    "prompt": "皮格（Pickle）的輪胎店裡有一些奇怪的輪胎，它們是什麼形狀？",
    "hint": "提示：想想關鍵字「三角形」。",
    "narratorHint": "皮格（Pickle）的輪胎店裡有一些奇怪的輪胎，它們是什麼形狀？ 請選 三角形。",
    "options": [
      {
        "id": "a",
        "label": "三角形",
        "visual": {
          "kind": "shape",
          "value": "▲"
        }
      },
      {
        "id": "b",
        "label": "正方形",
        "visual": {
          "kind": "shape",
          "value": "■"
        }
      },
      {
        "id": "c",
        "label": "圓形",
        "visual": {
          "kind": "shape",
          "value": "●"
        }
      }
    ],
    "correctOptionId": "a"
  },
  {
    "id": "level-21",
    "topic": "count",
    "animationType": "force",
    "title": "物理概念：摩擦力 (STEM：科學)",
    "prompt": "為什麼飆速在香蕉泥坡道上會滑下來？",
    "hint": "提示：想想關鍵字「力」。",
    "narratorHint": "為什麼飆速在香蕉泥坡道上會滑下來？ 請選 力。",
    "options": [
      {
        "id": "a",
        "label": "速度"
      },
      {
        "id": "b",
        "label": "力"
      },
      {
        "id": "c",
        "label": "重量"
      }
    ],
    "correctOptionId": "b"
  },
  {
    "id": "level-22",
    "topic": "color",
    "animationType": "color",
    "title": "拋物線與軌道預測 (STEM：數學/物理)",
    "prompt": "斷橋處有多個坡道，哪一個顏色（軌道）能成功飛越到對面？",
    "hint": "提示：想想關鍵字「紅色」。",
    "narratorHint": "斷橋處有多個坡道，哪一個顏色（軌道）能成功飛越到對面？ 請選 紅色。",
    "options": [
      {
        "id": "a",
        "label": "紅色",
        "visual": {
          "kind": "color",
          "value": "#ef4444"
        }
      },
      {
        "id": "b",
        "label": "藍色",
        "visual": {
          "kind": "color",
          "value": "#3b82f6"
        }
      },
      {
        "id": "c",
        "label": "綠色",
        "visual": {
          "kind": "color",
          "value": "#22c55e"
        }
      }
    ],
    "correctOptionId": "a"
  },
  {
    "id": "level-23",
    "topic": "count",
    "animationType": "measure",
    "title": "數據收集與比較 (STEM：數學)",
    "prompt": "救火任務中，需要選出水量最大的水箱，請比較體積（Volume）：",
    "hint": "提示：想想關鍵字「100」。",
    "narratorHint": "救火任務中，需要選出水量最大的水箱，請比較體積（Volume）： 請選 100。",
    "options": [
      {
        "id": "a",
        "label": "100",
        "visual": {
          "kind": "number",
          "value": "100"
        }
      },
      {
        "id": "b",
        "label": "101",
        "visual": {
          "kind": "number",
          "value": "101"
        }
      },
      {
        "id": "c",
        "label": "99",
        "visual": {
          "kind": "number",
          "value": "99"
        }
      }
    ],
    "correctOptionId": "a"
  },
  {
    "id": "level-24",
    "topic": "count",
    "animationType": "count",
    "title": "觀察、計數與倒數 (STEM：基礎數學)",
    "prompt": "觀察、計數與倒數 (STEM：基礎數學)",
    "hint": "提示：想想關鍵字「17」。",
    "narratorHint": "觀察、計數與倒數 (STEM：基礎數學) 請選 17。",
    "options": [
      {
        "id": "a",
        "label": "18",
        "visual": {
          "kind": "count",
          "value": "18"
        }
      },
      {
        "id": "b",
        "label": "17",
        "visual": {
          "kind": "count",
          "value": "17"
        }
      },
      {
        "id": "c",
        "label": "16",
        "visual": {
          "kind": "count",
          "value": "16"
        }
      }
    ],
    "correctOptionId": "b"
  },
  {
    "id": "level-25",
    "topic": "count",
    "animationType": "force",
    "title": "科學概念：張力 (STEM：物理)",
    "prompt": "庫瑟的奶奶（Grammy）用什麼方法救出失控的庫瑟？",
    "hint": "提示：想想關鍵字「抗張強度（Tensile strength）」。",
    "narratorHint": "庫瑟的奶奶（Grammy）用什麼方法救出失控的庫瑟？ 請選 抗張強度（Tensile strength）。",
    "options": [
      {
        "id": "a",
        "label": "速度"
      },
      {
        "id": "b",
        "label": "抗張強度（Tensile strength）"
      },
      {
        "id": "c",
        "label": "重量"
      }
    ],
    "correctOptionId": "b"
  }
];
