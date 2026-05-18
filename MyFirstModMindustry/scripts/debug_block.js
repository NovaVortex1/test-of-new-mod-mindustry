const t = Vars.content.block("penetration");
if(t != null){
    t.draw = function(tile){
        Draw.reset();
        Draw.rect(Core.atlas.find("penetration-outline"), tile.drawx(), tile.drawy());
    };
}