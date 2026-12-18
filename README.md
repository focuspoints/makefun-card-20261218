# 潮印回响 · Tidemark Echo

[![Make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![排名](https://make.fun/badge/best-card-game-20261218-0000/focuspoints/makefun-card-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![奖励](https://make.fun/badge/best-card-game-20261218-0000/focuspoints/makefun-card-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

《潮印回响》是一款离线运行的原创战术卡牌对决。玩家用五张带有元素、力量和费用的卡牌，在五个潮汐回合中读懂对手的意图，寻找元素优势，守住自己的生命值。

## 运行

项目不需要构建工具或网络请求。Node.js 22 及以上版本可以启动本地静态服务器。

```sh
node serve.ts 4173
```

打开 <http://127.0.0.1:4173/>。标题页支持鼠标点击或 Enter 开始，数字键 1–5 选择卡牌，Enter 结算当前回合，R 重新开始。

## 规则

Astra 克制 Verdant，Verdant 克制 Nacre，Nacre 克制 Astra。元素优势提供两点力量，比较结果会改变双方生命值和分数。每张卡牌的能力文字会提示额外效果。

## 交付检查

`main.ts` 会把 `game/` 与 `screenshots/` 复制到输出目录，并用 kit 中未修改的 `vendor/makefun-game.ts` 生成 dossier。

