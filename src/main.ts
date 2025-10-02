import * as ex from "excalibur";
import { Bird } from "./bird";
import { Ground } from "./ground";
import { Pipe } from "./pipe";
import { Level } from "./level";

const game = new ex.Engine({
  width: 400,
  height: 500,
  backgroundColor: ex.Color.fromHex("#54C0CA"),
  pixelArt: true,
  pixelRatio: 2,
  displayMode: ex.DisplayMode.FitScreen,
  scenes: { Level: Level },
});

game.start().then(() => {
  game.goToScene("Level");
});
