//get-weatherボタンがクリックされたときの処理
document.getElementById("get-weather").addEventListener("click", () => {
    //都市を取得
    let cityCode = document.getElementById("city-select").value;
    //都市が選択されていない場合はアラートを表示して処理を終了する
    if (!cityCode) {
        alert("都市を選択してください。");
        return;
    }
    //気象庁のAPIから取得した都市の天気情報を取得するURLを作成    
    let url = `https://www.jma.go.jp/bosai/forecast/data/forecast/${cityCode}.json`;
    //天気情報データを取得する
    fetch(url)
        //レスポンスが正常かどうかを確認するための処理
        //fetchが渡してきた値を、responseという引数で受け取る
        .then((response) => {
            //レスポンスが正常でない場合はエラーをスローする
            if (!response.ok) throw new Error("天気情報の取得に失敗しました。");
            //レスポンスが正常であればデータを返す
            return response.json();
        })
        //返されたデータを表示するための処理
        //returnされたデータを、weatherという引数で受け取る
        .then((weather) => {
            //weatherの中身をコンソールに出力して確認するための処理
            console.log(weather);
            //天気情報のデータから、必要な情報を取得するための処理
            let area = weather[0].timeSeries[0].areas[0];
            let tempsArea = weather[1].tempAverage.areas[0];
            //tempsAreaの中身をコンソールに出力して確認するための処理
            console.log(tempsArea);
            //天気情報を表示するための処理
            document.getElementById("publishingOffice").lastElementChild.textContent = weather[0].publishingOffice;
            document.getElementById("reportDatetime").lastElementChild.textContent = weather[0].reportDatetime;
            document.getElementById("targetArea").lastElementChild.textContent = area.area.name;
            document.getElementById("today").lastElementChild.textContent = area.weathers[0];
            document.getElementById("tomorrow").lastElementChild.textContent = area.weathers[1];
            document.getElementById("dayAfterTomorrow").lastElementChild.textContent = area.weathers[2];
            document.getElementById("todayHighTemperature").lastElementChild.textContent = tempsArea.max + "℃";
            document.getElementById("todayLowTemperature").lastElementChild.textContent = tempsArea.min + "℃";
        })
        .catch((error) => alert(error.message));
});
