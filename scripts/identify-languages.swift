import Foundation
import NaturalLanguage
let input = FileHandle.standardInput.readDataToEndOfFile()
let records = try JSONSerialization.jsonObject(with: input) as! [[String:String]]
var result = [[String:Any]]()
for record in records {
 let recognizer = NLLanguageRecognizer()
 recognizer.processString(record["text"]!)
 let hypotheses = recognizer.languageHypotheses(withMaximum: 3)
 let expectedCode = String(record["locale"]!.split(separator: "/")[0])
 let restricted = NLLanguageRecognizer()
 restricted.languageConstraints = [NLLanguage(rawValue: expectedCode)]
 restricted.processString(record["text"]!)
 let expectedSupported = restricted.dominantLanguage?.rawValue == expectedCode
 result.append(["locale":record["locale"]!,"detected":recognizer.dominantLanguage?.rawValue ?? "und","expectedSupported":expectedSupported,"hypotheses":Dictionary(uniqueKeysWithValues:hypotheses.map {($0.key.rawValue,$0.value)})])
}
let output = try JSONSerialization.data(withJSONObject: result, options: [.prettyPrinted,.sortedKeys])
FileHandle.standardOutput.write(output)
