/* ********************************************************************
//
// Modern Javascript: Promises
// Copyright 2026 Hans de Rooij
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//
// ***************************************************************** */

//Instantiate a promise object
export default function createPromise() {
    //Instantiate a promise object
    return new Promise((resolve, reject) => {
        //The promise will be pending for 0.5 seconds
        setTimeout(() => {
                //Most of the times, after waiting, your food will be ready
                if(Math.random() < 0.75) {
                    //Invoke function resolve to move to status fulfilled (i.e. your food is ready)
                    resolve('Your food is ready');
                }
                else { //Sometimes things go wrong
                    //Invoke function reject to move to status rejected (i.e. The chef fell ill)
                    reject(new Error('The chef fell ill, please go somewhere else'));
                }
            },
            500
        )
    })
}
